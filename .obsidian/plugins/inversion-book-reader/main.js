'use strict';

const { Component, ItemView, MarkdownRenderer, MarkdownView, Notice, Plugin, TFile, setIcon } = require('obsidian');

const TITLE = 'The Inversion of Greatness';
const VIEW = 'inversion-book-search';
const CONTENTS_VIEW = 'inversion-book-contents';
const SITE = 'https://inversionofgreatness.org';
const LINKS = [
  ['Website', SITE],
  ['Write to me', 'mailto:contact@inversionofgreatness.org'],
  ['How to cite', `${SITE}/site/how-to-cite.html`],
  ['Support', 'https://ko-fi.com/N8P320XLMD'],
];
const CONTENTS = '0. Front Matter/Table of Contents.md';
const GLOSSARY = '15. Back Matter/Glossary.md';
const INDEX = '15. Back Matter/Index.md';
const SYMBOLS = '15. Back Matter/Symbols.md';
const BIBLIOGRAPHY = '15. Back Matter/Bibliography.md';
const MARKER = 'inversion-book-reader.json';
const REFERENCE = /^Reference\/([^/]+)\/[^/]+\.md$/u;
const isBookFile = path => /^\d+\. [^/]+\/.+\.md$/u.test(path) || REFERENCE.test(path);
// Reference/Results/… → "Result"; one label per named-result page.
const referenceKind = path => {
  const folder = (path.match(REFERENCE) || [])[1] || '';
  return folder.endsWith('s') ? folder.slice(0, -1) : folder;
};
// Reference opens in its own column beside the book, never over the page being read.
const REFERENCE_PAGES = new Set([GLOSSARY, INDEX, SYMBOLS, BIBLIOGRAPHY]);
// Readers' own notes live in one folder that the book never writes to.
const NOTES = 'My Notes';
const isNotePath = path => path.startsWith(`${NOTES}/`) && path.endsWith('.md');
const isReferencePath = path => REFERENCE_PAGES.has(path) || REFERENCE.test(path) || isNotePath(path);
// Pages a reader can write notes on: the chapters, front matter, appendices and back matter.
const isNotablePath = path => /^\d+\. [^/]+\/.+\.md$/u.test(path) && path !== CONTENTS;
// A passage is identified by a short hash of its opening text, so notes stay with it.
function passageKey(text) {
  const norm = normalizeSpace(text).slice(0, 300);
  let h = 2166136261;
  for (let i = 0; i < norm.length; i++) { h ^= norm.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(36);
}
// The export's footer: "← [previous](…) | [next](…) →".
const FOOTER_LINE = /^\s*(?:←\s*)?\[[^\]]+\]\([^)]+\)(?:\s*\|\s*\[[^\]]+\]\([^)]+\))?\s*(?:→)?\s*$/u;
const isFooterLine = line => /[←→]/u.test(line) && FOOTER_LINE.test(line);
function isPageFooter(el) {
  const text = normalizeSpace(el.textContent);
  return text.length < 240 && /^←|→$/u.test(text) && el.querySelectorAll('a').length > 0 && el.querySelectorAll('a').length <= 2
    && !el.querySelector('.callout, blockquote, h1, h2, h3, h4, h5, h6');
}
function normalizeSpace(text) { return String(text || '').normalize('NFKC').replace(/\s+/gu, ' ').trim(); }
// Note files: JSON-quoted frontmatter values, then the reader's text.
function parseNote(path, raw) {
  const match = raw.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/u);
  if (!match) return null;
  const meta = {};
  for (const line of match[1].split(/\r?\n/u)) {
    const pair = line.match(/^([A-Za-z]+):\s*(.*)$/u);
    if (!pair) continue;
    try { meta[pair[1]] = pair[2].startsWith('"') ? JSON.parse(pair[2]) : pair[2]; } catch { meta[pair[1]] = pair[2]; }
  }
  if (!meta.page) return null;
  return { path, page: meta.page, line: Number(meta.line) || 0, key: meta.passage || '', quote: meta.quote || '', created: meta.created || '', text: match[2].trim() };
}
function noteFile({ page, line, key, quote, created, text }) {
  const title = page.split('/').pop().replace(/\.md$/u, '');
  return ['---', `book: ${JSON.stringify(`[[${title}]]`)}`, `page: ${JSON.stringify(page)}`, `line: ${line}`,
    `passage: ${JSON.stringify(key)}`, `quote: ${JSON.stringify(quote)}`, `created: ${JSON.stringify(created)}`, '---', '', text, ''].join('\n');
}
// Reading settings: each reader's own, kept in the plugin's data. Null means the book's default.
const READING = {
  size: { min: 13, max: 26, step: 1, unit: 'px', base: 16 },
  width: { min: 420, max: 1400, step: 40, unit: 'px', base: 704 },
};
const FACES = [
  ['book', 'Book', '"Source Serif 4", Georgia, serif'],
  ['classic', 'Classic', 'Georgia, "Times New Roman", serif'],
  ['sans', 'Sans', 'var(--font-interface)'],
];
const SPACING = [['tight', 'Tight', '1.5'], ['normal', 'Normal', '1.65'], ['loose', 'Loose', '1.85']];
const clampTo = (value, { min, max }) => Math.min(max, Math.max(min, Math.round(value)));
const SOURCE_RANK = { glossary: 180, reference: 160, symbol: 150, index: 140, bibliography: 60 };

// Symbols are written in LaTeX ($\Box$); readers type or paste the character (□), or its name.
const TEX = {
  Box: '□', Diamond: '◇', land: '∧', lor: '∨', neg: '¬', lnot: '¬', to: '→', rightarrow: '→', Rightarrow: '⇒',
  leftrightarrow: '↔', Leftrightarrow: '⇔', forall: '∀', exists: '∃', top: '⊤', bot: '⊥', therefore: '∴',
  equiv: '≡', models: '⊨', vdash: '⊢', varnothing: '∅', emptyset: '∅', in: '∈', notin: '∉', subseteq: '⊆',
  subset: '⊂', leq: '≤', geq: '≥', neq: '≠', prec: '≺', preceq: '⪯', succ: '≻', times: '×', cdot: '·',
  infty: '∞', sim: '∼', approx: '≈', langle: '⟨', rangle: '⟩', ldots: '…', dots: '…', mid: '|',
  alpha: 'α', beta: 'β', gamma: 'γ', Gamma: 'Γ', delta: 'δ', Delta: 'Δ', varepsilon: 'ε', epsilon: 'ε',
  theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', rho: 'ρ', sigma: 'σ', Sigma: 'Σ', tau: 'τ', phi: 'φ',
  varphi: 'φ', Phi: 'Φ', psi: 'ψ', Psi: 'Ψ', omega: 'ω', Omega: 'Ω',
};
function texToText(tex) {
  return tex.replace(/\$/gu, '')
    .replace(/\\\{/gu, '\u0001').replace(/\\\}/gu, '\u0002')
    .replace(/\\([A-Za-z]+)/gu, (all, name) => TEX[name] || all)
    .replace(/\\(?:mathrm|mathbf|mathcal|mathit|operatorname|text)\{([^}]*)\}/gu, '$1')
    .replace(/\\([A-Za-z]+)/gu, '$1')
    .replace(/\\[ ,;:!]/gu, ' ').replace(/[{}^_]/gu, '')
    .replace(/\u0001/gu, '{').replace(/\u0002/gu, '}').replace(/\s+/gu, ' ').trim();
}
const texNames = tex => (tex.match(/\\([A-Za-z]+)/gu) || []).map(name => name.slice(1)).filter(name => TEX[name]);
// Characters a search holds that are neither letters, digits nor spaces: the symbol part.
const symbolChars = text => [...new Set(text.normalize('NFKC').replace(/[\p{L}\p{N}\s.,;:'"’()-]/gu, ''))];

function plain(text) {
  return text.replace(/!?(\[([^\]]+)\])\([^)]+\)/g, '$2')
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, target, label) => label || target)
    .replace(/<[^>]+>/g, '').replace(/[*`]/g, '').replace(/\s+/g, ' ').trim();
}

const normalize = text => text.normalize('NFKC').toLowerCase();
const searchWords = text => normalize(text).match(/[\p{L}\p{N}]+/gu) || [];

// The name an Index line is filed under, without what follows it: section links, "see"
// pointers, Appendix notes, or a sentence describing the person ("Hoffman, Joshua, Hoffman
// and Rosenkrantz's work…" is filed under "Hoffman, Joshua").
function indexTerm(line) {
  const stop = line.search(/,\s*(?:\[§|\(\[§|\[?Glossary\b|\[?Appendix\b|\*?see\b)|\s\(\[§|:\s*§/iu);
  let term = plain(stop > 0 ? line.slice(0, stop) : line);
  if (term.length > 45 && term.includes(': ')) term = term.slice(0, term.indexOf(': '));
  if (term.length > 45) {
    const parts = term.split(/,\s+/u);
    const short = part => part && part.split(/\s+/u).length <= 3 && /^\p{Lu}/u.test(part);
    term = short(parts[1]) ? `${parts[0]}, ${parts[1]}` : parts[0];
  }
  return term;
}

// The split book stores a section title in the filename, and its glossary
// stores terms as bold paragraph labels. Keep source line numbers for navigation.
function searchBlocks(path, title, raw) {
  const blocks = [];
  const add = (label, text, line, kind) => {
    const snippet = plain(text);
    blocks.push({ path, label, snippet, line, kind, key: searchWords(label).join(' '), body: normalize(snippet) });
  };
  // A named-result page is one entry: its name, then the box text without the header line.
  if (REFERENCE.test(path)) {
    const body = raw.replace(/^﻿?---\r?\n[\s\S]*?\r?\n---\r?\n/u, '').split(/\r?\n/u)
      .map(line => line.replace(/^>\s?/u, ''))
      .filter(line => line.trim() && !/^\[!/u.test(line) && !/^\*\*.+\*\*\s*·/u.test(line) && !/^Stated at /u.test(line))
      .join(' ');
    add(title, body, 0, 'reference');
    blocks[blocks.length - 1].dependsOn = dependencyLinks(raw);
    const type = raw.match(/^>?\s*\*\*.+?\*\*\s*·\s*\*([^*]+)\*/mu);
    if (type) blocks[blocks.length - 1].boxType = type[1].trim();
    return blocks;
  }
  add(title, '', 0, 'heading');
  if (path === CONTENTS) return blocks;
  // Index lines read "Term, [§1.2](…), …; *see also* …": the term is the label.
  if (path === INDEX) {
    raw.split(/\r?\n/u).forEach((line, i) => {
      if (!line.trim() || /^#/u.test(line)) return;
      const term = indexTerm(line);
      if (!term) return;
      add(term, line.slice(term.length), i, 'index');
      // The places the book takes the term up, each a direct link, and its cross-references.
      const entry = blocks[blocks.length - 1];
      entry.places = [...line.matchAll(/\[(§[^\]]+)\]\(([^)]+)\)/gu)].map(([, label, target]) => {
        const { path: where, heading } = splitLink(target, '15. Back Matter');
        const number = (label.match(/^§\s?[\dA-Z]+(?:\.\d+)*/u) || [label])[0];
        const name = heading || where.split('/').pop().replace(/\.md$/u, '');
        return { label: number, path: where, heading, title: name.replace(/^[\d.]+\s+/u, '') };
      });
      const also = line.match(/(?:^|[,;]\s*)\*?see(?: also)?\*?\s+(.+)$/iu);
      entry.seeAlso = also ? also[1].split(';').map(name => plain(name).replace(/\.$/u, '')).filter(Boolean) : [];
    });
    return blocks;
  }

  let heading = title;
  let start = 0;
  let lines = [];
  const flush = () => {
    if (!lines.length) return;
    const text = lines.join(' ');
    const term = path === GLOSSARY && text.match(/^\*{2,3}(.+?)\*{2,3}\s*·\s*(.*)$/u);
    // Symbols: "**$\Box$** · *Necessity operator* · meaning". Found by character or by name.
    const symbol = path === SYMBOLS && text.match(/^\*\*(.+?)\*\*\s*·\s*\*([^*]+)\*\s*·?\s*(.*)$/u);
    // Bibliography: "Authors. Year. Title…" then a "^ref-…" line.
    const source = path === BIBLIOGRAPHY && text.replace(/\s*\^ref-\S+\s*$/u, '').match(/^(.+?)\.\s+((?:\d{4}[a-z]?|n\.d\.|forthcoming)(?:\/\d{4})?)\.\s+(.*)$/u);
    if (term) add(plain(term[1]), term[2], start, 'glossary');
    else if (symbol) {
      const character = texToText(symbol[1]);
      add(`${character} · ${plain(symbol[2])}`, symbol[3], start, 'symbol');
      const entry = blocks[blocks.length - 1];
      entry.key = searchWords(`${symbol[2]} ${texNames(symbol[1]).join(' ')}`).join(' ');
      entry.sym = character.normalize('NFKC');
      entry.snippet = plain(symbol[3]).replace(/\$([^$]+)\$/gu, (_, tex) => texToText(tex));
    } else if (source) {
      const authors = plain(source[1]);
      const many = authors.split(/,\s+|\s+and\s+/u).length > 4;
      const short = many ? `${authors.split(/,\s+/u).slice(0, 2).join(', ')} et al.` : authors;
      add(`${short} ${source[2]}`, `${authors} ${source[3]}`, start, 'bibliography');
      Object.assign(blocks[blocks.length - 1], {
        snippet: plain(source[3]), full: `${authors}. ${source[2]}. ${plain(source[3])}`,
        key: searchWords(`${authors} ${source[2]}`).join(' '),
      });
    } else if (plain(text)) add(heading, text, start, 'passage');
    lines = [];
  };
  let fence = '';
  let frontmatter = /^\uFEFF?---\r?\n/u.test(raw);
  raw.split(/\r?\n/u).forEach((line, i) => {
    if (frontmatter) {
      if (i && /^(---|\.\.\.)\s*$/u.test(line)) frontmatter = false;
      return;
    }
    const delimiter = line.match(/^\s{0,3}(`{3,}|~{3,})(.*)$/u);
    if (fence) {
      if (delimiter && delimiter[1][0] === fence[0] && delimiter[1].length >= fence.length && !delimiter[2].trim()) fence = '';
      return;
    }
    if (delimiter) { flush(); fence = delimiter[1]; return; }
    if (!line.trim() || /^\s*\[(?:←|→|Previous|Next)/u.test(line)) { flush(); return; }
    const header = line.match(/^\s{0,3}#{1,6}\s+(.+?)\s*#*\s*$/u);
    if (header) {
      flush();
      heading = plain(header[1]);
      add(heading, '', i, 'heading');
      return;
    }
    if (!lines.length) start = i;
    lines.push(line);
  });
  flush();
  return blocks;
}

// As in Quill, require all query words and favor exact phrases and headings.
function findMatches(blocks, query) {
  const words = searchWords(query);
  if (!words.length) return [];
  const terms = [...new Set(words)];
  const phrase = words.join(' ');
  const hits = [];
  for (const block of blocks) {
    if (!terms.every(term => block.key.includes(term) || block.body.includes(term))) continue;
    let score = block.kind === 'passage' ? 0 : 32;
    if (block.key === phrase && SOURCE_RANK[block.kind]) score += SOURCE_RANK[block.kind];
    if (block.key.includes(phrase)) score += 48;
    if (block.body.includes(phrase)) score += 24;
    score -= Math.min(block.body.length / 300, 8);
    hits.push({ block, score });
  }
  hits.sort((a, b) => b.score - a.score);
  return hits.slice(0, 40).map(({ block }) => block);
}

// What a reader searching a name or term wants first is where the book takes it up: the
// Glossary entry, the named result, the Index entry and its places. Section titles come next.
// Every passage that merely mentions it is last, one row per page.
const CURATED = new Set(['glossary', 'reference', 'symbol', 'index', 'bibliography']);

function searchBook(blocks, query) {
  const words = [...new Set(searchWords(query))];
  const symbols = symbolChars(query);
  const empty = { best: [], notes: [], sections: [], mentions: [] };
  if (!words.length && !symbols.length) return empty;
  const phrase = searchWords(query).join(' ');
  // Names match at the start of a word: "box" is not Boxhorn, "possibility" not Impossibility.
  const inKey = block => {
    const own = block.key.split(' ');
    return words.every(word => own.some(part => part.startsWith(word)));
  };
  const inBody = block => words.every(word => block.key.includes(word) || block.body.includes(word));

  // A search with symbol characters (□, ◇, ∀…) is answered from the Symbols page.
  if (symbols.length) {
    const best = blocks.filter(block => block.kind === 'symbol'
      && symbols.every(char => block.sym.includes(char))
      && words.every(word => block.key.includes(word) || normalize(block.sym).includes(word)))
      .sort((a, b) => a.sym.length - b.sym.length).slice(0, 12);
    return { best, notes: [], sections: [], mentions: [] };
  }

  // A box type ("lemma", "theorems", "corollaries") lists every box of that type, A to Z.
  const asType = phrase.replace(/ies$/u, 'y').replace(/s$/u, '');
  const typed = blocks.filter(block => block.kind === 'reference' && block.boxType && normalize(block.boxType) === asType);
  if (typed.length) return { best: typed.sort((a, b) => a.label.localeCompare(b.label)), typeList: typed[0].boxType, notes: [], sections: [], mentions: [] };

  // The reader's own notes that use every word.
  const notes = blocks.filter(block => block.kind === 'note' && inBody(block));

  // Best: the entry's name holds every searched word, or the search holds the entry's whole
  // name ("Joshua Rasmussen" finds the Index entry "Rasmussen").
  const full = [];
  const partial = [];
  for (const block of blocks) {
    if (!CURATED.has(block.kind) || !block.key) continue;
    if (inKey(block)) {
      const exact = block.key === phrase ? 100 : block.key.startsWith(phrase) ? 50 : 0;
      full.push({ block, score: 100 + exact + SOURCE_RANK[block.kind] / 10 - block.key.length / 50 });
    } else if (block.kind !== 'bibliography') {
      const own = block.key.split(' ');
      if (own.every(word => words.includes(word))) partial.push({ block, score: 95 + SOURCE_RANK[block.kind] / 10 + own.length * 2 });
    }
  }
  const best = [...full, ...partial].sort((a, b) => b.score - a.score).map(hit => hit.block).slice(0, 12);

  const sections = blocks.filter(block => block.kind === 'heading' && (block.line === 0 || /^[\dA-Z]+(?:\.\d+)+\s/u.test(block.label)) && inKey(block)).slice(0, 10);

  // Mentions: passages (and Glossary definitions) that use every word, grouped by page.
  const pages = new Map();
  for (const block of blocks) {
    if (!(block.kind === 'passage' || (block.kind === 'glossary' && !inKey(block)))) continue;
    if (!inBody(block)) continue;
    const page = pages.get(block.path) || { path: block.path, title: block.path.split('/').pop().replace(/\.md$/u, ''), count: 0, line: block.line, snippet: block.snippet, exact: false };
    page.count++;
    if (!page.exact && block.body.includes(phrase)) Object.assign(page, { exact: true, line: block.line, snippet: block.snippet });
    pages.set(block.path, page);
  }
  const mentions = [...pages.values()].sort((a, b) => (b.exact - a.exact) || (b.count - a.count));
  return { best, notes, sections, mentions };
}

function excerpt(text, query) {
  const lower = normalize(text);
  const terms = searchWords(query);
  const phraseAt = terms.length ? lower.indexOf(terms.join(' ')) : -1;
  const first = terms.map(term => lower.indexOf(term)).filter(index => index >= 0);
  const at = phraseAt >= 0 ? phraseAt : first.length ? Math.min(...first) : 0;
  let start = Math.max(0, at - 48);
  let end = Math.min(text.length, at + 145);
  const firstSpace = text.indexOf(' ', start);
  const lastSpace = text.lastIndexOf(' ', end);
  if (start > 0 && firstSpace >= start && firstSpace < at) start = firstSpace + 1;
  if (end < text.length && lastSpace > at) end = lastSpace;
  return `${start ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;
}

// "Depends on" and "Dependency routes" lines name earlier results by link: [[Name]] or
// [[Name|shown]]. Section links ([[2.4 …#…|§2.4]]) are filtered out when the graph is built,
// since only names of named-result pages become edges.
function dependencyLinks(raw) {
  const targets = [];
  for (const line of raw.split(/\r?\n/u)) {
    if (!/\*\*(?:Depends on|Dependency routes):\*\*/u.test(line)) continue;
    for (const m of line.matchAll(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/gu)) targets.push(m[1].trim());
  }
  return targets;
}

// Name → { block, restsOn: [names], supports: [names] }, over the named-result pages only.
function buildGraph(blocks) {
  const graph = new Map();
  const key = name => normalize(name).replace(/[*_]/gu, '').trim();
  for (const block of blocks) if (block.kind === 'reference') graph.set(key(block.label), { block, restsOn: [], supports: [] });
  for (const node of graph.values()) {
    for (const target of node.block.dependsOn || []) {
      const other = graph.get(key(target));
      if (!other || other === node || node.restsOn.includes(other)) continue;
      node.restsOn.push(other);
      other.supports.push(node);
    }
  }
  graph.lookup = name => graph.get(key(name));
  return graph;
}

// Everything a result rests on, nearest first, each listed once.
function wholeChain(node) {
  const seen = new Set([node]);
  const out = [];
  let level = [node];
  while (level.length) {
    const next = [];
    for (const n of level) for (const r of n.restsOn) if (!seen.has(r)) { seen.add(r); out.push(r); next.push(r); }
    level = next;
  }
  return out;
}

function sourceLabel(hit) {
  if (hit.kind === 'glossary') return 'Glossary';
  if (hit.kind === 'index') return 'Index';
  if (hit.kind === 'symbol') return 'Symbol';
  if (hit.kind === 'bibliography') return 'Bibliography';
  if (hit.kind === 'reference') return hit.boxType || referenceKind(hit.path);
  if (hit.kind === 'note') return 'My note';
  return hit.path.split('/')[0].replace(/^\d+\.\s*/u, '');
}

// The Contents page is "#### Part" headings over nested link lists. Read it into parts of
// items, each with its vault path and children; nesting follows the list indent.
function splitLink(target, from = '0. Front Matter') {
  const decoded = decodeURIComponent(target);
  const hash = decoded.indexOf('#');
  const parts = from.split('/');
  for (const piece of (hash < 0 ? decoded : decoded.slice(0, hash)).split('/')) {
    if (piece === '..') parts.pop();
    else if (piece && piece !== '.') parts.push(piece);
  }
  return { path: parts.join('/'), heading: hash < 0 ? '' : decoded.slice(hash + 1) };
}
const resolveLink = (target, from) => splitLink(target, from).path;

// Under the Appendices heading the word is redundant: "Appendix A: Modal Logic Primer" reads
// "A. Modal Logic Primer", like "1. Groundwork".
const appendixLabel = label => label.replace(/^Appendix ([A-Z])\s*[:\-–—]\s*/u, '$1. ');

function parseContents(raw) {
  const parts = [];
  let part = null;
  let stack = [];
  for (const line of raw.split(/\r?\n/u)) {
    const head = line.match(/^#{1,6}\s+(.+?)\s*$/u);
    if (head) { part = { title: plain(head[1]), items: [] }; parts.push(part); stack = []; continue; }
    const item = line.match(/^(\s*)[-*]\s+\[(.+?)\]\(([^)]+)\)\s*(?:·\s*(.*))?$/u);
    if (!item) continue;
    if (!part) { part = { title: '', items: [] }; parts.push(part); }
    const indent = item[1].replace(/\t/gu, '    ').length;
    const node = { label: appendixLabel(plain(item[2])), ...splitLink(item[3]), note: item[4] ? plain(item[4]) : '', children: [] };
    while (stack.length && stack[stack.length - 1].indent >= indent) stack.pop();
    (stack.length ? stack[stack.length - 1].node.children : part.items).push(node);
    stack.push({ indent, node });
  }
  return parts;
}

class ContentsView extends ItemView {
  constructor(leaf, reader) {
    super(leaf);
    this.reader = reader;
    this.rows = new Map();
  }

  getViewType() { return CONTENTS_VIEW; }
  getDisplayText() { return 'Contents'; }
  getIcon() { return 'list'; }

  async onOpen() {
    this.contentEl.empty();
    this.contentEl.addClass('inversion-book-sidebar', 'inversion-book-contents-pane');
    const band = this.contentEl.createDiv({ cls: 'inversion-book-band' });
    band.createSpan({ cls: 'inversion-book-band-title', text: TITLE });
    this.tree = this.contentEl.createDiv({ cls: 'inversion-book-search-body inversion-book-tree' });
    // The book's home, contact and support, always at the foot of the panel.
    const links = this.contentEl.createDiv({ cls: 'inversion-book-links' });
    LINKS.forEach(([label, url], i) => {
      if (i) links.createSpan({ cls: 'inversion-book-links-sep', text: '·' });
      links.createEl('a', { text: label, href: url, cls: 'external-link', attr: { target: '_blank', rel: 'noopener' } });
    });
    this.registerEvent(this.app.workspace.on('file-open', file => this.mark(file && file.path)));
    this.app.workspace.onLayoutReady(() => void this.render().catch(error => console.error(TITLE, error)));
  }

  async render() {
    this.tree.empty();
    this.rows.clear();
    const file = this.app.vault.getAbstractFileByPath(CONTENTS);
    if (!(file instanceof TFile)) { this.tree.createDiv({ cls: 'inversion-book-status', text: 'The Contents page is missing.' }); return; }
    for (const part of parseContents(await this.app.vault.cachedRead(file))) {
      if (part.title) this.tree.createDiv({ cls: 'inversion-toc-part', text: part.title });
      const list = this.tree.createDiv({ cls: 'inversion-toc-list' });
      for (const item of part.items) this.addItem(list, item, 0, null);
    }
    const active = this.app.workspace.getActiveFile();
    this.mark(active && active.path);
  }

  addItem(parent, item, depth, owner) {
    const wrap = parent.createDiv({ cls: `inversion-toc-item depth-${depth}` });
    const row = wrap.createDiv({ cls: 'inversion-toc-row' });
    const toggle = row.createSpan({ cls: 'inversion-toc-toggle' });
    const link = row.createEl('a', { cls: 'inversion-toc-link', text: item.label, href: '#' });
    link.addEventListener('click', event => { event.preventDefault(); void this.reader.openPage(item.path, 0, item.heading); });
    const entry = { wrap, row, owner };
    this.rows.set(item.heading ? `${item.path}#${item.heading}` : item.path, entry);
    if (item.children.length) {
      // Chapters fold; the chapter you are in opens by itself.
      wrap.addClass('is-collapsed');
      setIcon(toggle, 'chevron-right');
      toggle.setAttr('role', 'button');
      toggle.setAttr('aria-label', 'Show sections');
      toggle.addEventListener('click', () => wrap.toggleClass('is-collapsed', !wrap.hasClass('is-collapsed')));
      const children = wrap.createDiv({ cls: 'inversion-toc-children' });
      for (const child of item.children) this.addItem(children, child, depth + 1, entry);
    }
  }

  // The row for the page, or for the subsection being read when there is one.
  mark(path, heading) {
    if (!this.tree) return;
    this.tree.querySelectorAll('.inversion-toc-row.is-active').forEach(el => el.removeClass('is-active'));
    const entry = path && ((heading && this.rows.get(`${path}#${heading}`)) || this.rows.get(path));
    if (!entry) return;
    entry.row.addClass('is-active');
    for (let up = entry; up; up = up.owner) up.wrap.removeClass('is-collapsed');
    entry.row.scrollIntoView({ block: 'nearest' });
  }
}

class SearchView extends ItemView {
  constructor(leaf, reader) {
    super(leaf);
    this.reader = reader;
    this.generation = 0;
  }

  getViewType() { return VIEW; }
  getDisplayText() { return 'Search book'; }
  getIcon() { return 'search'; }

  async onOpen() {
    this.contentEl.empty();
    this.contentEl.addClass('inversion-book-sidebar');
    const band = this.contentEl.createDiv({ cls: 'inversion-book-band' });
    band.addClass('inversion-book-iconbar');
    for (const [icon, name, path] of [
      ['list', 'Contents', CONTENTS], ['book-open', 'Glossary', GLOSSARY], ['list-ordered', 'Index', INDEX],
      ['sigma', 'Symbols', SYMBOLS], ['library', 'Bibliography', BIBLIOGRAPHY],
    ]) this.addLink(band, icon, name, path);
    const mine = band.createEl('button', { cls: 'inversion-book-icon', attr: { 'aria-label': 'My notes' } });
    setIcon(mine, 'sticky-note');
    mine.addEventListener('click', () => { this.input.value = ''; this.showAllNotes(); });
    const body = this.contentEl.createDiv({ cls: 'inversion-book-search-body' });
    this.input = body.createEl('input', {
      cls: 'inversion-book-query', type: 'search',
      attr: { 'aria-label': 'Search book', placeholder: 'Search the book, back matter and symbols' },
    });
    this.status = body.createDiv({ cls: 'inversion-book-status', attr: { role: 'status' } });
    this.results = body.createDiv({ cls: 'inversion-book-results' });
    // Search once typing pauses, not on every keystroke.
    this.registerDomEvent(this.input, 'input', () => {
      window.clearTimeout(this.pending);
      this.pending = window.setTimeout(() => void this.refresh(), 140);
    });
    this.registerDomEvent(this.input, 'keydown', event => {
      if (event.key === 'ArrowDown' || event.key === 'Enter') {
        const first = this.results.querySelector('button');
        if (first) { event.preventDefault(); first.focus(); }
      }
    });
  }

  async onClose() { this.generation++; window.clearTimeout(this.pending); }

  addLink(parent, icon, name, path) {
    const button = parent.createEl('button', { cls: 'inversion-book-icon', attr: { 'aria-label': name } });
    setIcon(button, icon);
    button.addEventListener('click', () => void (path === CONTENTS ? this.reader.showContentsPanel() : this.reader.openPage(path)));
  }

  // One card per Glossary entry, named result or Index entry. An Index card lists its places
  // as direct links, and its see-also names as new searches.
  addBest(parent, hit, query) {
    const card = parent.createDiv({ cls: `inversion-book-card is-${hit.kind}` });
    // The card is the quick reference: a click unfolds the whole entry in place. Only the
    // icons open a full page beside the book.
    const head = card.createEl(hit.kind === 'index' ? 'div' : 'button', { cls: 'inversion-book-card-head' });
    head.createSpan({ cls: 'inversion-book-result-label', text: hit.label });
    head.createSpan({ cls: `inversion-book-source is-${hit.kind}`, text: sourceLabel(hit) });
    // A named result's stable ID, for citing it; a click copies it.
    const id = hit.kind === 'reference' && this.reader.ids && this.reader.ids[hit.label];
    if (id) {
      const tag = card.createEl('button', { cls: 'inversion-book-id', text: id, attr: { 'aria-label': `Copy ${id}` } });
      tag.addEventListener('click', event => {
        event.stopPropagation();
        void navigator.clipboard.writeText(id).then(() => { tag.setText('Copied'); window.setTimeout(() => tag.setText(id), 1200); });
      });
    }
    if (hit.kind !== 'index') {
      const whole = hit.full || hit.snippet || '';
      if (!whole) return;
      const shown = excerpt(whole, query);
      const body = card.createDiv({ cls: 'inversion-book-excerpt', text: shown });
      if (shown === whole) {
        const deps = hit.kind === 'reference' && this.reader.graph && this.reader.graph.lookup(hit.label);
        if (deps && (deps.restsOn.length || deps.supports.length)) { this.addDependencies(card, deps); head.setAttr('aria-expanded', 'false'); head.addEventListener('click', () => card.toggleClass('is-open', !card.hasClass('is-open'))); }
        else head.addClass('is-static');
        return;
      }
      head.setAttr('aria-expanded', 'false');
      const deps = hit.kind === 'reference' && this.reader.graph && this.reader.graph.lookup(hit.label);
      const links = deps && (deps.restsOn.length || deps.supports.length) ? this.addDependencies(card, deps) : null;
      head.addEventListener('click', () => {
        const open = !card.hasClass('is-open');
        card.toggleClass('is-open', open);
        head.setAttr('aria-expanded', String(open));
        body.setText(open ? whole : shown);
      });
      return;
    }
    const places = card.createDiv({ cls: 'inversion-book-places' });
    for (const place of hit.places || []) {
      const button = places.createEl('button', { cls: 'inversion-book-place' });
      button.createSpan({ cls: 'inversion-book-place-number', text: place.label });
      button.createSpan({ text: place.title });
      button.addEventListener('click', () => void this.reader.openPage(place.path, 0, place.heading));
    }
    if (hit.seeAlso && hit.seeAlso.length) {
      const also = card.createDiv({ cls: 'inversion-book-see-also', text: 'See also ' });
      hit.seeAlso.forEach((name, i) => {
        if (i) also.appendText(' · ');
        const link = also.createEl('a', { text: name, href: '#' });
        link.addEventListener('click', event => {
          event.preventDefault();
          this.input.value = name;
          void this.refresh();
        });
      });
    }
  }

  addNote(parent, note, query) {
    // The note itself, then where it is. A click opens the page at its passage.
    const button = parent.createEl('button', { cls: 'inversion-book-row' });
    button.createSpan({ cls: 'inversion-book-row-label', text: appendixLabel(note.title) });
    button.createSpan({ cls: 'inversion-book-excerpt', text: query ? excerpt(note.snippet, query) : note.snippet.slice(0, 220) });
    button.addEventListener('click', () => void this.reader.openPassage(note));
  }

  // Every note, in book order, each linking back to its passage.
  showAllNotes() {
    this.generation++;
    this.results.empty();
    const notes = this.reader.noteBlocks();
    this.status.setText(notes.length ? '' : 'No notes yet. Hover a paragraph and press + in the margin.');
    if (!notes.length) return;
    const el = this.results.createDiv({ cls: 'inversion-book-group' });
    el.createDiv({ cls: 'inversion-book-group-title', text: `My notes · ${notes.length}` });
    for (const note of notes) this.addNote(el, note, '');
  }

  // Shown when a result's card is open: what it rests on, what rests on it, its whole chain.
  addDependencies(card, node) {
    const box = card.createDiv({ cls: 'inversion-deps' });
    const row = (label, nodes, limit) => {
      if (!nodes.length) return;
      const line = box.createDiv({ cls: 'inversion-deps-row' });
      line.createSpan({ cls: 'inversion-deps-label', text: label });
      const list = line.createSpan({ cls: 'inversion-deps-list' });
      const draw = all => {
        list.empty();
        (all ? nodes : nodes.slice(0, limit)).forEach((n, i) => {
          if (i) list.appendText(' · ');
          const a = list.createEl('a', { text: n.block.label, href: '#' });
          a.addEventListener('click', event => { event.preventDefault(); event.stopPropagation(); this.input.value = n.block.label; void this.refresh(); });
        });
        if (!all && nodes.length > limit) {
          list.appendText(' · ');
          const more = list.createEl('a', { cls: 'inversion-deps-more', text: `${nodes.length - limit} more`, href: '#' });
          more.addEventListener('click', event => { event.preventDefault(); event.stopPropagation(); draw(true); });
        }
      };
      draw(false);
    };
    row('Rests on', node.restsOn, 8);
    row('Supports', node.supports, 8);
    const chain = wholeChain(node);
    if (chain.length > node.restsOn.length) {
      const toggle = box.createEl('a', { cls: 'inversion-deps-chain', text: `Whole chain · ${chain.length} results`, href: '#' });
      toggle.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        toggle.remove();
        row('Whole chain', chain, chain.length);
      });
    }
    return box;
  }

  async refresh() {
    const generation = ++this.generation;
    const query = this.input.value.trim();
    if (!query) { this.results.empty(); this.status.setText(''); return; }
    if (!this.reader.indexReady) this.status.setText('Reading the book…');
    try {
      const blocks = [...await this.reader.index(), ...this.reader.noteBlocks()];
      if (generation !== this.generation) return;
      const { best, notes, sections, mentions, typeList } = searchBook(blocks, query);
      this.results.empty();
      this.status.setText(best.length || notes.length || sections.length || mentions.length ? '' : 'No matches.');
      const group = title => {
        const el = this.results.createDiv({ cls: 'inversion-book-group' });
        if (title) el.createDiv({ cls: 'inversion-book-group-title', text: title });
        return el;
      };

      if (best.length) {
        const el = group(typeList ? `${best.length} ${typeList.toLowerCase()} boxes` : '');
        for (const hit of best) this.addBest(el, hit, query);
      }
      if (notes.length) {
        const el = group('My notes');
        for (const note of notes) this.addNote(el, note, query);
      }
      if (sections.length) {
        const el = group('Sections');
        for (const hit of sections) {
          const button = el.createEl('button', { cls: 'inversion-book-row' });
          button.createSpan({ cls: 'inversion-book-row-label', text: hit.label });
          button.createSpan({ cls: 'inversion-book-source', text: sourceLabel(hit) });
          button.addEventListener('click', () => void this.reader.openPage(hit.path, hit.line));
        }
      }
      if (mentions.length) {
        // Folded when the book's own entries already answer the search.
        const total = mentions.reduce((sum, page) => sum + page.count, 0);
        const details = this.results.createEl('details', { cls: 'inversion-book-group inversion-book-mentions' });
        if (!best.length && !sections.length) details.open = true;
        details.createEl('summary', { cls: 'inversion-book-group-title', text: `Every mention · ${total} on ${mentions.length} ${mentions.length === 1 ? 'page' : 'pages'}` });
        for (const page of mentions.slice(0, 60)) {
          const button = details.createEl('button', { cls: 'inversion-book-row' });
          button.createSpan({ cls: 'inversion-book-row-label', text: page.title });
          button.createSpan({ cls: 'inversion-book-source', text: page.count > 1 ? `${page.count}×` : '' });
          button.createSpan({ cls: 'inversion-book-excerpt', text: excerpt(page.snippet, query) });
          button.addEventListener('click', () => void this.reader.openPage(page.path, page.line));
        }
      }
    } catch (error) {
      if (generation === this.generation) this.status.setText('The book could not be searched. Try again.');
      console.error(TITLE, error);
    }
  }
}

class InversionBookReader extends Plugin {
  // Register everything at once, so panels saved in the layout always come back. The vault's
  // file list may still be loading here; anything that needs the book waits for layout-ready.
  // Panels are not detached on unload: Obsidian keeps them where the reader left them.
  onload() {
    this.registerView(VIEW, leaf => new SearchView(leaf, this));
    this.registerView(CONTENTS_VIEW, leaf => new ContentsView(leaf, this));
    document.body.classList.add('inversion-book-reader');
    this.register(() => document.body.classList.remove('inversion-book-reader'));
    for (const event of ['modify', 'create', 'delete', 'rename']) {
      this.registerEvent(this.app.vault.on(event, (file, oldPath) => {
        if (isBookFile(file.path) || (oldPath && isBookFile(oldPath))) { this.bookIndex = undefined; this.indexReady = false; }
      }));
    }
    // The Contents page gets its own layout; the class rides on each rendered block.
    // Every block is tagged English so justified text can hyphenate instead of stretching gaps.
    this.registerMarkdownPostProcessor((el, ctx) => {
      el.setAttr('lang', 'en');
      if (isNotablePath(ctx.sourcePath) && isPageFooter(el)) { el.addClass('inversion-page-footer'); return; }
      if (isNotablePath(ctx.sourcePath)) this.decorateBlock(el, ctx);
      if (ctx.sourcePath !== CONTENTS) return;
      el.addClass('inversion-contents');
      el.querySelectorAll('a').forEach(link => {
        const label = link.querySelector('strong') || link;
        const short = appendixLabel(label.textContent || '');
        if (short !== label.textContent) label.textContent = short;
      });
    });
    this.addCommand({ id: 'contents', name: 'Open table of contents', callback: () => void this.openPage(CONTENTS) });
    this.addCommand({ id: 'contents-panel', name: 'Show contents panel', callback: () => void this.app.workspace.ensureSideLeaf(CONTENTS_VIEW, 'left', { active: true }) });
    this.addCommand({ id: 'search', name: 'Search book', callback: () => void this.openSearch(true) });
    this.app.workspace.onLayoutReady(() => void this.startReading().catch(error => console.error(TITLE, error)));
  }

  // Every start: Contents on the left, Search on the right. The first start also opens the
  // Contents page in the middle.
  async startReading() {
    const { workspace, vault } = this.app;
    if (!vault.getAbstractFileByPath(MARKER) || !vault.getAbstractFileByPath(CONTENTS)) {
      console.warn(TITLE, 'book files not found; reader panels not opened');
      return;
    }
    await workspace.ensureSideLeaf(CONTENTS_VIEW, 'left', { active: false, reveal: true });
    await this.openSearch(false);
    // The middle band: where you are in the book, with previous and next page.
    await this.loadContents();
    this.registerEvent(workspace.on('file-open', () => this.decorateAll()));
    this.registerEvent(workspace.on('layout-change', () => this.decorateAll()));
    this.register(() => document.querySelectorAll('.inversion-crumb, .inversion-page-nav, .inversion-width-handle').forEach(el => el.remove()));
    this.register(() => this.closeReadingPanel());
    this.register(() => document.querySelectorAll('.inversion-continuation').forEach(flow => { this.endContinuation(flow); flow.remove(); }));
    this.register(() => document.querySelectorAll('.has-book-crumb').forEach(el => el.removeClass('has-book-crumb')));
    this.decorateAll();
    const saved = ((await this.loadData()) || {}).lastRead;
    const recent = workspace.getMostRecentLeaf(workspace.rootSplit);
    if (saved && saved.path !== saved.start && recent && recent.view instanceof MarkdownView && recent.view.file
      && recent.view.file.path === saved.start && this.where.has(saved.path)) {
      await this.openPage(saved.path, 0, saved.heading);
    }
    // Read the book for search in the background, after the first page has drawn, so the
    // first search answers at once.
    window.setTimeout(() => void this.index().catch(error => console.error(TITLE, error)), 800);
    // Readers' notes: read them once, then follow changes in the notes folder.
    await this.loadNotes();
    this.app.workspace.getLeavesOfType('markdown').forEach(leaf => {
      if (leaf.view.file && isNotablePath(leaf.view.file.path) && leaf.view.previewMode) leaf.view.previewMode.rerender(true);
    });
    for (const event of ['create', 'modify', 'delete']) {
      this.registerEvent(this.app.vault.on(event, file => { if (isNotePath(file.path)) void this.noteChanged(file, event); }));
    }
    this.registerEvent(this.app.vault.on('rename', (file, oldPath) => {
      if (isNotePath(oldPath)) this.dropNote(oldPath);
      if (isNotePath(file.path)) void this.noteChanged(file, 'modify');
    }));
    // Links clicked in the book or the reference column go to the right column.
    this.registerDomEvent(document, 'click', event => this.routeLink(event), { capture: true });
    try { this.ids = JSON.parse(await this.app.vault.adapter.read(`${this.manifest.dir}/ids.json`)); } catch { this.ids = null; }
    const prior = (await this.loadData()) || {};
    this.referenceLeafId = prior.referenceLeafId;
    this.reading = prior.reading || {};
    this.applyReading();
    this.register(() => ['--book-text-size', '--file-line-width', '--book-reading-font', '--book-leading'].forEach(name => document.body.style.removeProperty(name)));
    if (prior.opened) return;
    if (!workspace.getActiveFile()) await this.openPage(CONTENTS);
    await this.saveSettings({ opened: true });
  }

  async saveSettings(change) {
    await this.saveData({ ...((await this.loadData()) || {}), ...change });
  }

  showContentsPanel() {
    return this.app.workspace.ensureSideLeaf(CONTENTS_VIEW, 'left', { active: true, reveal: true });
  }

  // The reference column: one split to the right of the book, reused for every lookup.
  referenceLeaf() {
    const leaf = this.referenceLeafId && this.app.workspace.getLeafById(this.referenceLeafId);
    return leaf && leaf.view && leaf.getRoot() === this.app.workspace.rootSplit ? leaf : null;
  }

  async ensureReferenceLeaf() {
    const existing = this.referenceLeaf();
    if (existing) return existing;
    const leaf = this.app.workspace.createLeafBySplit(this.readingLeaf(), 'vertical');
    this.referenceLeafId = leaf.id;
    await this.saveSettings({ referenceLeafId: leaf.id });
    return leaf;
  }

  // The reading column: the book leaf the reader was last in, never the reference column.
  readingLeaf() {
    const { workspace } = this.app;
    const reference = this.referenceLeaf();
    const recent = workspace.getMostRecentLeaf(workspace.rootSplit);
    if (recent && recent !== reference) return recent;
    let found = null;
    workspace.iterateRootLeaves(leaf => { if (!found && leaf !== reference) found = leaf; });
    if (found) return found;
    return reference ? workspace.createLeafBySplit(reference, 'vertical', true) : workspace.getLeaf(false);
  }

  leafOf(element) {
    let match = null;
    this.app.workspace.iterateRootLeaves(leaf => { if (!match && leaf.containerEl.contains(element)) match = leaf; });
    return match;
  }

  // A link in the book to the Glossary or Bibliography opens beside it; a § link in the
  // reference column opens in the book. Same-column links keep Obsidian's own behaviour,
  // and Ctrl/Cmd-click still opens a new tab.
  routeLink(event) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element && event.target.closest('a.internal-link');
    if (!link) return;
    const leaf = this.leafOf(link);
    if (!leaf || !(leaf.view instanceof MarkdownView) || !leaf.view.file) return;
    const href = link.getAttr('data-href') || link.getAttr('href') || '';
    const target = this.app.metadataCache.getFirstLinkpathDest(decodeURIComponent(href.split('#')[0]), leaf.view.file.path);
    if (!target) return;
    const toReference = isReferencePath(target.path);
    if (toReference === (leaf === this.referenceLeaf())) return;
    event.preventDefault();
    event.stopPropagation();
    void this.openIn(toReference, target, href, leaf.view.file.path);
  }

  async openIn(toReference, file, href, sourcePath) {
    try {
      const leaf = toReference ? await this.ensureReferenceLeaf() : this.readingLeaf();
      if (href.includes('#') && typeof leaf.openLinkText === 'function') await leaf.openLinkText(href, sourcePath, { state: { mode: 'preview' } });
      else await leaf.openFile(file, { state: { mode: 'preview' } });
    } catch (error) {
      new Notice('This page could not be opened.');
      console.error(TITLE, error);
    }
  }

  // Contents order gives each page its place (part, chapter, section) and its neighbours.
  async loadContents() {
    const file = this.app.vault.getAbstractFileByPath(CONTENTS);
    if (!(file instanceof TFile)) return;
    this.where = new Map();
    this.order = [];
    this.headingPlace = new Map();
    const walk = (items, part, trail) => items.forEach(item => {
      if (item.heading) this.headingPlace.set(`${item.path}#${item.heading}`, { part, trail: [...trail, item] });
      else if (!this.where.has(item.path)) {
        this.where.set(item.path, { part, trail: [...trail, item], index: this.order.length });
        this.order.push(item);
      }
      walk(item.children, part, [...trail, item]);
    });
    for (const part of parseContents(await this.app.vault.cachedRead(file))) walk(part.items, part.title, []);
  }

  decorateAll() {
    if (!this.where) return;
    this.app.workspace.getLeavesOfType('markdown').forEach(leaf => this.decorate(leaf.view));
  }

  decorate(view) {
    if (!(view instanceof MarkdownView) || !view.headerEl) return;
    const header = view.headerEl;
    const place = view.file && this.where.get(view.file.path);
    header.querySelectorAll('.inversion-crumb, .inversion-page-nav').forEach(el => el.remove());
    if (view.bookPath !== (view.file && view.file.path)) { view.bookPath = view.file && view.file.path; view.bookCurrent = null; }
    header.toggleClass('has-book-crumb', Boolean(place));
    const nav = createDiv({ cls: 'inversion-page-nav' });
    header.insertBefore(nav, header.querySelector('.view-actions'));
    const aa = nav.createEl('button', { cls: 'clickable-icon inversion-reading-button', text: 'Aa', attr: { 'aria-label': 'Reading settings' } });
    aa.addEventListener('click', event => { event.stopPropagation(); this.toggleReadingPanel(aa); });
    this.addWidthHandles(view);
    if (!place) return;

    const crumb = createDiv({ cls: 'inversion-crumb' });
    const title = header.querySelector('.view-header-title-container');
    header.insertBefore(crumb, title ? title.nextSibling : null);
    const current = view.bookCurrent || { path: view.file.path, heading: null };
    this.drawCrumb(crumb, this.where.get(current.path) || place, current.heading && this.headingPlace.get(`${current.path}#${current.heading}`));
    this.followScroll(view);

    // Previous/next follow the section being read, including sections loaded below the page.
    const buttons = [[-1, 'chevron-left', 'Previous'], [1, 'chevron-right', 'Next']].map(([step, icon, word]) => {
      const button = nav.createEl('button', { cls: 'clickable-icon inversion-page-step' });
      setIcon(button, icon);
      button.addEventListener('click', () => {
        const here = this.where.get((view.bookCurrent && view.bookCurrent.path) || view.file.path) || place;
        const target = this.order[here.index + step];
        if (target) void this.openPage(target.path);
      });
      return { button, step, word };
    });
    view.bookNavUpdate = () => {
      const here = this.where.get((view.bookCurrent && view.bookCurrent.path) || view.file.path) || place;
      for (const { button, step, word } of buttons) {
        const target = this.order[here.index + step];
        button.setAttr('aria-label', target ? `${word}: ${target.label}` : `No ${word.toLowerCase()} page`);
        button.toggleClass('is-disabled', !target);
      }
    };
    view.bookNavUpdate();
  }

  // ---------- Readers' notes ----------
  async loadNotes() {
    this.notes = new Map();
    const files = this.app.vault.getMarkdownFiles().filter(file => isNotePath(file.path));
    for (const file of files) {
      const note = parseNote(file.path, await this.app.vault.cachedRead(file));
      if (note) this.notes.set(file.path, note);
    }
  }

  dropNote(path) {
    const old = this.notes && this.notes.get(path);
    if (!old) return null;
    this.notes.delete(path);
    return old;
  }

  async noteChanged(file, event) {
    if (!this.notes) return;
    const old = this.dropNote(file.path);
    if (event !== 'delete' && file instanceof TFile) {
      const note = parseNote(file.path, await this.app.vault.read(file));
      if (note) this.notes.set(file.path, note);
    }
    const pages = new Set([old && old.page, this.notes.get(file.path) && this.notes.get(file.path).page].filter(Boolean));
    window.clearTimeout(this.noteRedraw);
    this.noteRedraw = window.setTimeout(() => pages.forEach(page => this.redrawPage(page)), 150);
  }

  redrawPage(page) {
    this.app.workspace.getLeavesOfType('markdown').forEach(leaf => {
      if (leaf.view.file && leaf.view.file.path === page && leaf.view.previewMode) leaf.view.previewMode.rerender(true);
    });
    document.querySelectorAll('.inversion-continued').forEach(wrap => {
      const flow = wrap.closest('.inversion-continuation');
      if (wrap.dataset.path === page && flow && flow.bookComponent) void this.renderContinued(wrap, flow.bookComponent);
    });
  }

  notesFor(page, key) {
    if (!this.notes) return [];
    // A note whose page no longer exists (an edition regrouped the pages) follows its passage.
    const gone = note => !this.app.vault.getAbstractFileByPath(note.page);
    return [...this.notes.values()].filter(note => note.key === key && (note.page === page || gone(note)))
      .sort((a, b) => a.created.localeCompare(b.created));
  }

  // Search blocks for the notes, in book order.
  noteBlocks() {
    if (!this.notes) return [];
    const order = path => (this.where && this.where.has(path) ? this.where.get(path).index : 1e6);
    return [...this.notes.values()].map(note => {
      const title = note.page.split('/').pop().replace(/\.md$/u, '');
      return { ...note, kind: 'note', label: title, title, snippet: note.text, key: searchWords(title).join(' '), body: normalize(`${note.text} ${note.quote}`) };
    }).sort((a, b) => (order(a.page) - order(b.page)) || (a.line - b.line));
  }

  // Each passage gets a + in the margin, and its notes beside it. As in Quill, a note is
  // written and edited in its own margin card; the note file never has to be opened.
  decorateBlock(el, ctx) {
    const text = normalizeSpace(el.textContent);
    if (text.length < 2 || el.querySelector(':scope > :is(h1, h2, h3, h4, h5, h6, hr)')) return;
    const key = passageKey(text);
    el.addClass('inversion-notable');
    // The margin holds the passage's notes and, under them, the + where a new one would go.
    const margin = el.createDiv({ cls: 'inversion-margin' });
    for (const note of this.notesFor(ctx.sourcePath, key)) this.showCard(margin.createDiv({ cls: 'inversion-margin-note' }), note);
    el.toggleClass('has-notes', margin.childElementCount > 0);
    const flash = this.pendingFlash;
    if (flash && flash.page === ctx.sourcePath && flash.key === key) {
      this.pendingFlash = null;
      el.addClass('is-flash');
      window.setTimeout(() => el.scrollIntoView({ block: 'center', behavior: 'smooth' }), 50);
      window.setTimeout(() => el.removeClass('is-flash'), 2200);
    }
    const add = margin.createEl('button', { cls: 'inversion-add-note', attr: { 'aria-label': 'Add a note here' } });
    setIcon(add, 'plus');
    add.addEventListener('click', event => {
      event.stopPropagation();
      const info = ctx.getSectionInfo(el);
      const card = createDiv({ cls: 'inversion-margin-note' });
      margin.insertBefore(card, add);
      this.editCard(card, null, { page: ctx.sourcePath, line: info ? info.lineStart : 0, key, quote: text.slice(0, 140) });
    });
  }

  async openPassage(note) {
    this.pendingFlash = { page: note.page, key: note.key };
    await this.openPage(note.page, note.line);
    // A page already on screen is not drawn again by itself; ask once so the passage can glow.
    window.setTimeout(() => { if (this.pendingFlash) this.redrawPage(note.page); }, 300);
    window.setTimeout(() => { this.pendingFlash = null; }, 3000);
  }

  showCard(card, note) {
    card.empty();
    card.removeClass('is-editing');
    card.setAttr('tabindex', '0');
    card.setAttr('aria-label', 'Edit this note');
    card.createDiv({ cls: 'inversion-margin-text', text: note.text || '(empty note)' });
    card.onclick = () => this.editCard(card, note);
    card.onkeydown = event => { if (event.key === 'Enter') { event.preventDefault(); this.editCard(card, note); } };
  }

  editCard(card, note, passage) {
    card.empty();
    card.addClass('is-editing');
    card.onclick = null;
    card.onkeydown = null;
    card.removeAttribute('aria-label');
    const area = card.createEl('textarea', { cls: 'inversion-note-input', attr: { placeholder: 'Your note', rows: '4' } });
    area.value = note ? note.text : '';
    // Only Save. Esc or a click elsewhere leaves the note as it was; saving it empty removes it.
    const actions = card.createDiv({ cls: 'inversion-note-actions' });
    const save = actions.createEl('button', { cls: 'mod-cta', text: 'Save' });
    const away = event => { if (!card.contains(event.target)) done(); };
    const done = () => {
      document.removeEventListener('pointerdown', away, true);
      if (note) this.showCard(card, note); else card.remove();
    };
    window.setTimeout(() => document.addEventListener('pointerdown', away, true));
    const submit = async () => {
      const text = area.value.trim();
      if (note && text === note.text) { done(); return; }
      if (!note && !text) { done(); return; }
      save.disabled = true;
      document.removeEventListener('pointerdown', away, true);
      try {
        const file = note && this.app.vault.getAbstractFileByPath(note.path);
        if (note && !text) { if (file instanceof TFile) await this.app.fileManager.trashFile(file); }
        else if (note) { if (file instanceof TFile) await this.app.vault.modify(file, noteFile({ ...note, text })); }
        else await this.saveNote({ ...passage, text });
      } catch (error) {
        save.disabled = false;
        new Notice('The note could not be saved.');
        console.error(TITLE, error);
      }
    };
    save.addEventListener('click', event => { event.stopPropagation(); void submit(); });
    area.addEventListener('click', event => event.stopPropagation());
    area.addEventListener('keydown', event => {
      if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); void submit(); }
      if (event.key === 'Escape') { event.preventDefault(); done(); }
    });
    window.setTimeout(() => { area.focus(); area.setSelectionRange(area.value.length, area.value.length); });
  }

  async saveNote(note) {
    const { vault } = this.app;
    if (!vault.getAbstractFileByPath(NOTES)) await vault.createFolder(NOTES);
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
    const title = note.page.split('/').pop().replace(/\.md$/u, '').replace(/[\\/:*?"<>|#^[\]]/gu, '');
    const file = await vault.create(`${NOTES}/${title} · ${stamp}.md`, noteFile({ ...note, created: now.toISOString() }));
    const parsed = parseNote(file.path, await vault.read(file));
    if (parsed) this.notes.set(file.path, parsed);
    this.redrawPage(note.page);
  }

  // ---------- Reading settings ----------
  applyReading() {
    const { size, width, face, spacing } = this.reading;
    const set = (name, value) => value ? document.body.style.setProperty(name, value) : document.body.style.removeProperty(name);
    set('--book-text-size', size && `${size}px`);
    set('--file-line-width', width && `${width}px`);
    set('--book-reading-font', face && (FACES.find(f => f[0] === face) || [])[2]);
    set('--book-leading', spacing && (SPACING.find(f => f[0] === spacing) || [])[2]);
    if (this.panel) this.fillReadingPanel();
  }

  updateReading(change) {
    Object.assign(this.reading, change);
    this.applyReading();
    window.clearTimeout(this.savingReading);
    this.savingReading = window.setTimeout(() => void this.saveSettings({ reading: this.reading }), 300);
  }

  toggleReadingPanel(anchor) {
    if (this.panel) { this.closeReadingPanel(); return; }
    this.panel = document.body.createDiv({ cls: 'inversion-reading-panel' });
    const box = anchor.getBoundingClientRect();
    this.panel.style.top = `${box.bottom + 6}px`;
    this.panel.style.right = `${Math.max(8, window.innerWidth - box.right)}px`;
    this.fillReadingPanel();
    const close = event => { if (this.panel && !this.panel.contains(event.target)) this.closeReadingPanel(); };
    window.setTimeout(() => document.addEventListener('pointerdown', close, true));
    this.closePanelListener = close;
  }

  closeReadingPanel() {
    if (this.closePanelListener) document.removeEventListener('pointerdown', this.closePanelListener, true);
    if (this.panel) this.panel.remove();
    this.panel = null;
  }

  fillReadingPanel() {
    const panel = this.panel;
    panel.empty();
    const row = label => {
      const el = panel.createDiv({ cls: 'inversion-reading-row' });
      el.createSpan({ cls: 'inversion-reading-label', text: label });
      return el.createDiv({ cls: 'inversion-reading-controls' });
    };
    const stepper = (label, key, shown) => {
      const spec = READING[key];
      const current = this.reading[key] || spec.base;
      const controls = row(label);
      const down = controls.createEl('button', { cls: 'inversion-reading-step', text: '−', attr: { 'aria-label': `Smaller ${label.toLowerCase()}` } });
      controls.createSpan({ cls: 'inversion-reading-value', text: shown(current) });
      const up = controls.createEl('button', { cls: 'inversion-reading-step', text: '+', attr: { 'aria-label': `Larger ${label.toLowerCase()}` } });
      down.addEventListener('click', () => this.updateReading({ [key]: clampTo(current - spec.step, spec) }));
      up.addEventListener('click', () => this.updateReading({ [key]: clampTo(current + spec.step, spec) }));
    };
    const choice = (label, key, options) => {
      const controls = row(label);
      controls.addClass('is-segmented');
      const current = this.reading[key] || options[key === 'face' ? 0 : 1][0];
      for (const [value, name] of options) {
        const button = controls.createEl('button', { cls: 'inversion-reading-choice', text: name });
        button.toggleClass('is-active', value === current);
        button.addEventListener('click', () => this.updateReading({ [key]: value }));
      }
    };
    stepper('Text size', 'size', value => `${value}`);
    // Shown as about how many characters fit on a line at the chosen size.
    stepper('Column width', 'width', value => `${Math.round((value - 104) / ((this.reading.size || READING.size.base) * 0.5))} per line`);
    choice('Typeface', 'face', FACES);
    choice('Line spacing', 'spacing', SPACING);
    const reset = panel.createEl('button', { cls: 'inversion-reading-reset', text: 'Reset' });
    reset.addEventListener('click', () => { this.reading = {}; this.updateReading({}); });
  }

  // Drag either edge of the column to make it wider or narrower; it stays centred.
  addWidthHandles(view) {
    const host = view.contentEl.querySelector('.markdown-reading-view');
    if (!host || host.querySelector('.inversion-width-handle')) return;
    // Notes sit in the margin when there is room beside the column, under the passage when not.
    const fit = () => {
      const sizer = host.querySelector('.markdown-preview-sizer');
      if (sizer) host.toggleClass('notes-inline', (host.clientWidth - sizer.offsetWidth) / 2 < 250);
    };
    const watch = new ResizeObserver(fit);
    watch.observe(host);
    const sizer = host.querySelector('.markdown-preview-sizer');
    if (sizer) watch.observe(sizer);
    this.register(() => watch.disconnect());
    fit();
    for (const side of ['left', 'right']) {
      const handle = host.createDiv({ cls: `inversion-width-handle is-${side}`, attr: { 'aria-label': 'Drag to change column width' } });
      handle.addEventListener('pointerdown', event => {
        event.preventDefault();
        handle.setPointerCapture(event.pointerId);
        handle.addClass('is-dragging');
        const box = host.getBoundingClientRect();
        const centre = box.left + box.width / 2;
        const move = e => this.updateReading({ width: clampTo(Math.min(2 * Math.abs(e.clientX - centre), box.width - 24), READING.width) });
        const stop = () => {
          handle.removeClass('is-dragging');
          handle.removeEventListener('pointermove', move);
          handle.removeEventListener('pointerup', stop);
          handle.removeEventListener('pointercancel', stop);
        };
        handle.addEventListener('pointermove', move);
        handle.addEventListener('pointerup', stop);
        handle.addEventListener('pointercancel', stop);
      });
    }
  }

  drawCrumb(crumb, place, sub) {
    crumb.empty();
    const trail = sub ? sub.trail : place.trail;
    if (place.part) crumb.createSpan({ cls: 'inversion-crumb-part', text: place.part });
    trail.forEach((item, i) => {
      if (place.part || i) crumb.createSpan({ cls: 'inversion-crumb-sep', text: '›' });
      const last = i === trail.length - 1;
      const step = crumb.createEl(last ? 'span' : 'a', { cls: last ? 'inversion-crumb-here' : 'inversion-crumb-link', text: item.label });
      if (!last) step.addEventListener('click', event => { event.preventDefault(); void this.openPage(item.path, 0, item.heading); });
    });
  }

  // As the page scrolls, the trail, the Contents panel and ‹ › follow the section and
  // subsection in view, across the sections loaded below the page.
  followScroll(view) {
    const scroller = view.contentEl.querySelector('.markdown-reading-view .markdown-preview-view');
    if (!scroller) return;
    this.setupContinuation(view, scroller);
    if (scroller.bookFollowing) return;
    scroller.bookFollowing = true;
    let queued = false;
    const update = () => {
      queued = false;
      if (!view.file) return;
      const top = scroller.getBoundingClientRect().top + 90;
      let current = view.bookCurrent || { path: view.file.path, heading: null };
      if (scroller.scrollTop < 40) current = { path: view.file.path, heading: null };
      else {
        let found = null;
        scroller.querySelectorAll('[data-heading], .inversion-continued').forEach(el => {
          if (el.getBoundingClientRect().top > top) return;
          if (el.classList.contains('inversion-continued')) { found = { path: el.dataset.path, heading: null }; return; }
          const wrap = el.closest('.inversion-continued');
          const path = wrap ? wrap.dataset.path : view.file.path;
          const heading = el.getAttribute('data-heading');
          if (this.headingPlace.has(`${path}#${heading}`)) found = { path, heading };
          else if (!found || found.path !== path) found = { path, heading: null };
        });
        if (found) current = found;
      }
      const before = view.bookCurrent || { path: view.file.path, heading: null };
      if (current.path === before.path && current.heading === before.heading) return;
      view.bookCurrent = current;
      const crumb = view.headerEl.querySelector('.inversion-crumb');
      const place = this.where.get(current.path);
      if (crumb && place) this.drawCrumb(crumb, place, current.heading && this.headingPlace.get(`${current.path}#${current.heading}`));
      if (view.bookNavUpdate) view.bookNavUpdate();
      this.app.workspace.getLeavesOfType(CONTENTS_VIEW).forEach(leaf => leaf.view.mark && leaf.view.mark(current.path, current.heading));
      this.rememberPlace(view.file.path, current);
    };
    scroller.addEventListener('scroll', () => { if (!queued) { queued = true; window.requestAnimationFrame(update); } }, { passive: true });
  }

  // Each section stays its own page; the rest of its chapter loads below as the reader
  // nears the end. At the chapter's end, a card leads on to the next chapter.
  setupContinuation(view, scroller) {
    if (!this.where || !view.file) return;
    const start = view.file.path;
    let flow = scroller.querySelector(':scope > .inversion-continuation');
    if (flow && flow.dataset.start === start) return;
    if (flow) { this.endContinuation(flow); flow.remove(); }
    const place = this.where.get(start);
    if (!place) return;
    flow = scroller.createDiv({ cls: 'inversion-continuation' });
    flow.dataset.start = start;
    const component = new Component();
    component.load();
    flow.bookComponent = component;
    const sentinel = flow.createDiv({ cls: 'inversion-continuation-end' });
    const chapter = path => path.split('/')[0];
    let last = place.index;
    let loading = false;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) void loadNext();
    }, { root: scroller, rootMargin: '0px 0px 1400px 0px' });
    flow.bookObserver = observer;
    const loadNext = async () => {
      if (loading || !flow.isConnected) return;
      const next = this.order[last + 1];
      if (!next) { observer.disconnect(); return; }
      if (chapter(next.path) !== chapter(start)) {
        observer.disconnect();
        const card = createDiv({ cls: 'inversion-next-chapter' });
        card.createDiv({ cls: 'inversion-next-chapter-label', text: 'Next chapter' });
        const link = card.createEl('a', { cls: 'inversion-next-chapter-title', text: next.label, href: '#' });
        link.addEventListener('click', event => { event.preventDefault(); void this.openPage(next.path); });
        flow.insertBefore(card, sentinel);
        return;
      }
      loading = true;
      last++;
      const wrap = createDiv({ cls: 'inversion-continued' });
      wrap.dataset.path = next.path;
      flow.insertBefore(wrap, sentinel);
      try { await this.renderContinued(wrap, component); }
      catch (error) { console.error(TITLE, error); }
      finally { loading = false; }
      // Still near the end (a short section): keep going.
      observer.unobserve(sentinel);
      observer.observe(sentinel);
    };
    observer.observe(sentinel);
  }

  endContinuation(flow) {
    if (flow.bookObserver) flow.bookObserver.disconnect();
    if (flow.bookComponent) flow.bookComponent.unload();
  }

  async renderContinued(wrap, component) {
    const file = this.app.vault.getAbstractFileByPath(wrap.dataset.path);
    if (!(file instanceof TFile)) return;
    const raw = await this.app.vault.cachedRead(file);
    const body = raw.replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---\r?\n/u, '').split(/\r?\n/u).filter(line => !isFooterLine(line)).join('\n');
    wrap.empty();
    wrap.createDiv({ cls: 'inline-title inversion-continued-title', text: appendixLabel(file.basename) });
    const content = wrap.createDiv({ cls: 'markdown-rendered inversion-continued-body' });
    await MarkdownRenderer.render(this.app, body, content, file.path, component);
  }

  // Reopening the vault returns to the section the reader was in.
  rememberPlace(start, current) {
    this.lastRead = { start, path: current.path, heading: current.heading || '' };
    window.clearTimeout(this.savingPlace);
    this.savingPlace = window.setTimeout(() => void this.saveSettings({ lastRead: this.lastRead }), 1000);
  }

  async openSearch(focus) {
    const leaf = await this.app.workspace.ensureSideLeaf(VIEW, 'right', { active: focus });
    if (focus && leaf.view instanceof SearchView) leaf.view.input.focus();
  }

  async openPage(path, line = 0, heading = '') {
    const { vault, workspace } = this.app;
    const file = vault.getAbstractFileByPath(path);
    if (!(file instanceof TFile)) { new Notice('This page is missing from the reader vault.'); return; }
    try {
      // Reference pages open in the reference column; book pages in the reading column.
      const leaf = isReferencePath(path) ? await this.ensureReferenceLeaf() : this.readingLeaf();
      const eState = heading ? { subpath: `#${heading}` } : { line, scroll: line };
      await leaf.openFile(file, { active: !isReferencePath(path), state: { mode: 'preview' }, eState });
    } catch (error) {
      new Notice('This page could not be opened.');
      console.error(TITLE, error);
    }
  }

  index() {
    if (this.bookIndex) return this.bookIndex;
    const { vault } = this.app;
    const build = async () => {
      const files = vault.getMarkdownFiles().filter(file => isBookFile(file.path));
      const blocks = [];
      for (let i = 0; i < files.length; i += 32) {
        const batch = files.slice(i, i + 32);
        const results = await Promise.all(batch.map(async file => searchBlocks(file.path, file.basename, await vault.cachedRead(file))));
        for (const result of results) blocks.push(...result);
      }
      return blocks;
    };
    this.indexReady = false;
    const job = build().then(blocks => {
      if (this.bookIndex === job) { this.indexReady = true; this.graph = buildGraph(blocks); }
      return blocks;
    }, error => {
      if (this.bookIndex === job) this.bookIndex = undefined;
      throw error;
    });
    this.bookIndex = job;
    return job;
  }
}

module.exports = InversionBookReader;
module.exports.searchModel = { buildGraph, wholeChain, dependencyLinks, isFooterLine, splitLink, passageKey, parseNote, noteFile, isReferencePath, searchBlocks, findMatches, searchBook, excerpt, isBookFile, sourceLabel, parseContents };
