'use strict';

const { Component, ItemView, MarkdownRenderer, MarkdownView, Menu, Modal, Notice, Plugin, TFile, addIcon, requestUrl, setIcon } = require('obsidian');
// Margin notes (author, 2026-12-11): a line running the full height, lines of text beside it.
const MARGIN_ICON = 'inversion-margin-notes';
// The Boxes button (author, 2026-12-12: a box with lines in it, like the book's own boxes).
const BOXES_ICON = 'inversion-boxes';
const BOXES_ICON_SVG = '<g fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="14" width="80" height="72" rx="12"/><path d="M28 36h44"/><path d="M28 51h44"/><path d="M28 66h28"/></g>';
// The Index (author, 2026-12-20): an arrow down beside A over Z. Drawn here, since some Obsidian
// versions lack the A-to-Z icon and left the button blank.
const INDEX_ICON = 'inversion-index';
const INDEX_ICON_SVG = '<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" transform="scale(4.1667)"><path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M20 8h-5"/><path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10"/><path d="M15 14h5l-5 6h5"/></g>';
const MARGIN_ICON_SVG = '<g fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"><path d="M16 8v84"/><path d="M36 22h48"/><path d="M36 41h48"/><path d="M36 60h48"/><path d="M36 79h32"/></g>';

const TITLE = 'The Inversion of Greatness';
// Error reports go here by email, from the selection bar's Report (author, 2026-12-12).
const REPORT_ADDRESS = 'review@inversionofgreatness.org';
// The reader's report (author, 2026-12-15): one page in its own folder, which updates never touch,
// opened from the footer's Report and beside the book, in the Notebook's column (author: not part of the
// Notebook itself). Report on a passage adds it to the page and opens the page; Send mails the whole page at once, and once sent it moves to Sent.
const REPORTS = 'My Reports/Report.md';
const SENT_REPORTS = 'My Reports/Sent';
const REPORTS_HEAD = '# My Reports\n\nReports from the book collect here. Add anything else below, then press Send at the top.\n';
const SUBTITLE = 'From the Nature of Necessity to Maximum Possibility';
const VIEW = 'inversion-book-search';
const CONTENTS_VIEW = 'inversion-book-contents';
const SITE = 'https://inversionofgreatness.org';
// The foot of the Contents panel, each opening outside Obsidian (author, 2026-12-07).
const LINKS = [
  ['Website', SITE],
  ['Cite', `${SITE}/site/how-to-cite.html`],
  ['Contact', 'mailto:contact@inversionofgreatness.org'],
  ['Report', null],
  ['Support', 'https://ko-fi.com/N8P320XLMD'],
];
const HOME_PAGE = 'Home.md';
// The author renamed the reader home page (2026-12-11); the old name still works.
const READER_HOMES = ['Site/The Inversion of Greatness · OE.md', 'Site/The Inversion of Greatness · Obsidian Edition.md', 'Site/Home (Obsidian).md'];
const CLEAN_HOME = 'Workbench/Home Page.md';
const homePage = vault => READER_HOMES.find(path => vault.getAbstractFileByPath(path) instanceof TFile) || HOME_PAGE;
// Results left the Companion for the back matter (author, 2026-12-12).
const RESOURCE_NOTES = [
  // The S5 Pipeline, as the book and the website call it; the file is still Outline.md (author, 2026-12-20).
  ['The S5 Pipeline', 'Outline.md'],
  ['Summary', '0. Front Matter/Summary.md'],
  // Resources, the same five pages as the website's (author, 2026-12-20): Arguments by Conclusion and
  // Rights left the list; they are to be reached from the Arguments page and the end of Chapter 6.
  ['How to Cite', 'How to Cite.md'],
  ['Changelog', 'Changelog.md'],
  ['Copyright', '0. Front Matter/Copyright.md'],
  ['License', 'License.md'],
  // Boxes left the list (author, 2026-12-20): How to Read's code table shows a box of each kind on a point.
];
// The page that explains the boxes shows the book's first box of each kind it names (author, 2026-12-11).
const BOX_GUIDE = 'Boxes.md';
// The side panel's key to the codes, in the words of the Boxes page, in its order: what the argument
// takes in, what it proves, what it does to a view (author, 2026-12-17: THM = Theorem, and what a theorem is).
const CODE_KEY = [
  ['DEF', 'definition', 'Definition', 'what a word means for the rest of the argument.'],
  ['PRE', 'premise', 'Premise', 'accepted without proof; its box says what accepting it costs.'],
  ['CON', 'condition', 'Condition', 'one of the three things any change needs: time, space, and substance.'],
  ['LEM', 'lemma', 'Lemma', 'a small step, proved on the way to something bigger.'],
  ['THM', 'theorem', 'Theorem', 'one of the main results, proved all the way.'],
  ['COR', 'corollary', 'Corollary', 'follows straight from a result already proved.'],
  ['PRO', 'proposition', 'Proposition', 'proved, but only for a stated case.'],
  ['PRI', 'principle', 'Principle', 'a general result set out in one place and used again and again.'],
  ['IDN', 'identification', 'Identification', 'two things first met separately are the same thing.'],
  ['RGT', 'right', 'Right', 'something the argument proves every person is owed.'],
  ['ARG', 'argument', 'Argument', 'numbered steps, so anyone who disagrees can point to the one they reject.'],
  ['DSJ', 'disjunction', 'Disjunction', 'every way a view could go, and what each way costs.'],
  ['DGN', 'diagnostic', 'Diagnostic', 'a test run on one claim, and where it stops showing anything.'],
  ['DSL', 'dissolution', 'Dissolution', 'what a view pictures can’t exist, though the picture can still be drawn.'],
];
// A table of box codes (How to Read's key: Code | Box | What it does) shows each code in its box's
// colour, as the boxes themselves do (author, 2026-12-20).
function colourCodeTable(el) {
  for (const table of el.querySelectorAll('table')) {
    const heads = [...table.querySelectorAll('thead th')].map(th => th.textContent.trim());
    if (heads[0] !== 'Code' || heads[1] !== 'Box') continue;
    for (const row of table.querySelectorAll('tbody tr')) {
      const cell = row.cells[0];
      const entry = cell && CODE_KEY.find(([code]) => code === cell.textContent.trim());
      if (!entry) continue;
      cell.addClass('inversion-code-cell');
      cell.style.color = `var(--box-${entry[1]}, var(--box-neutral, var(--book-accent)))`;
      cell.style.fontWeight = '600';
    }
  }
}
const BOX_KINDS = ['theorem', 'proposition', 'corollary', 'lemma', 'identification', 'right', 'dissolution', 'definition',
  'premise', 'condition', 'principle', 'disjunction', 'argument', 'diagnostic', 'note', 'question'];
// The quickest ways in, listed at the top of the contents under its buttons (author, 2026-12-19).
const START_NOTES = [['How to Read', 'How to Read.md'], ['Summary', '0. Front Matter/Summary.md'], ['The S5 Pipeline', 'Outline.md']];
// The Home tab's icons, as the website's (author, 2026-12-20).
const HOME_ICONS = { 'How to Read': 'signpost', 'Summary': 'file-text', 'The S5 Pipeline': 'list-ordered', 'Notebook': 'notebook-pen',
  'How to Cite': 'quote', 'Changelog': 'history', 'Copyright': 'copyright', 'License': 'file-check', 'Boxes': 'boxes' };
function startNotes(vault, writing) {
  return START_NOTES.flatMap(([label, file]) => {
    const path = [writing && !file.includes('/') ? `Site/${file}` : file, file].find(candidate => vault.getAbstractFileByPath(candidate) instanceof TFile);
    return path ? [{ label, path, heading: '', children: [] }] : [];
  });
}
function resourceNotes(vault, writing) {
  const notes = RESOURCE_NOTES.flatMap(([label, ...files]) => {
    const path = files.map(file => (writing && !file.includes('/') ? `Site/${file}` : file))
      .find(candidate => vault.getAbstractFileByPath(candidate) instanceof TFile);
    return path ? [{ label, path, heading: '', children: [] }] : [];
  });
  // The Obsidian Edition has no How to Read, whose code table replaced the Boxes page, so there
  // Boxes keeps its place at the end of the list (2026-12-20).
  const guide = (writing ? ['Site/How to Read.md', 'How to Read.md'] : ['How to Read.md']).some(file => vault.getAbstractFileByPath(file) instanceof TFile);
  if (!guide) {
    const boxes = (writing ? ['Site/Boxes.md', 'Boxes.md'] : ['Boxes.md']).find(file => vault.getAbstractFileByPath(file) instanceof TFile);
    if (boxes) notes.push({ label: 'Boxes', path: boxes, heading: '', children: [] });
  }
  return notes;
}
const CONTENTS = '0. Front Matter/Table of Contents.md';
const GLOSSARY = '15. Back Matter/Glossary.md';
const INDEX = '15. Back Matter/Index.md';
const SYMBOLS = '15. Back Matter/Symbols.md';
const RESULTS = '15. Back Matter/Results.md';
const ARGUMENTS = '15. Back Matter/Arguments.md';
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
const REFERENCE_PAGES = new Set([GLOSSARY, RESULTS, ARGUMENTS, INDEX, SYMBOLS, BIBLIOGRAPHY]);
// The back-matter panel's tabs, in the order a reader reaches for them.
// The Notes page: every footnote in the book, drawn by the plugin from the footnotes it already reads,
// so no generated page enters the manuscript (author, 2026-12-13). Its key is no vault path.
const NOTES_PAGE = 'inversion:notes';
// The tabs follow the Contents order, Symbols beside the Glossary (author, 2026-12-13).
const BACK_MATTER = [['sigma', 'Symbols', SYMBOLS], ['book-open', 'Glossary', GLOSSARY], ['list', 'Results', RESULTS], ['list-tree', 'Arguments', ARGUMENTS], ['[1]', 'Footnotes', NOTES_PAGE], ['library', 'Bibliography', BIBLIOGRAPHY], [INDEX_ICON, 'Index', INDEX]];
// Readers' own notes live in one folder that the book never writes to.
const NOTES = 'My Notes';
// The search panel's filters: icon, name, the kind of entry it lists, and the box's prompt.
const FILTERS = [
  ['search', 'All', '', 'Search the book'],
  ['book-open', 'Glossary', 'glossary', 'Filter the glossary'],
  [INDEX_ICON, 'Index', 'index', 'Filter the index'],
  ['sigma', 'Symbols', 'symbol', 'Filter the symbols'],
  ['library', 'Bibliography', 'bibliography', 'Filter the bibliography'],
];
const SHOWN_AT_ONCE = 120;
// Lists drawn one line per entry, in batches of this many rows (author, 2026-12-11).
const COMPACT_LISTS = new Set(['symbol', 'glossary', 'index', 'results']);
const BATCH = 60;
const indexLetter = hit => { const c = (hit.label || '').normalize('NFD').charAt(0).toUpperCase(); return /[A-Z]/u.test(c) ? c : '#'; };
// Results in book order: chapter number, then section number, then name.
const sectionParts = text => String(text || '').split('.').map(n => (/^\d+$/u.test(n) ? Number(n) : 1e4));
// A result's box type, and the order the Results list groups them in "By type" (author, 2026-12-12).
const RESULT_TYPES = ['theorem', 'proposition', 'corollary', 'lemma', 'principle', 'premise', 'identification', 'right', 'disjunction', 'argument', 'diagnostic', 'dissolution', 'definition'];
const RESULT_TYPE_NAMES = { theorem: 'Theorems', proposition: 'Propositions', corollary: 'Corollaries', lemma: 'Lemmas', principle: 'Principles', premise: 'Premises', identification: 'Identifications', right: 'Rights', disjunction: 'Disjunctions', argument: 'Arguments', diagnostic: 'Diagnostics', dissolution: 'Dissolutions', other: 'Other' };
RESULT_TYPE_NAMES.definition = 'Definitions';
const resultType = hit => {
  if (hit?.path?.startsWith('Reference/Definitions/')) return 'definition';
  const name = normalize(((hit && hit.boxType) || '').split(';')[0]);
  return RESULT_TYPES.find(type => new RegExp('\\b' + type + '\\b', 'u').test(name)) || 'other';
};
// The colour a card or row takes is its page box's: an Identification is filed with the definitions, but its box
// has a colour of its own, on the page and the website (one look on every surface: author, 2026-12-18).
const boxTone = hit => /\bidentification\b/iu.test((hit && hit.boxType) || '') ? 'identification' : resultType(hit);
// A glossary entry names its kind after the word, in full (author, 2026-12-12).
// Entries glossing a foreign word carry no kind of their own and read as a Term.
const GLOSSARY_SHORT = { definition: 'Definition', concept: 'Concept', identification: 'Identification', principle: 'Principle', condition: 'Condition', premise: 'Premise', notation: 'Notation', bearer: 'Bearer' };
const glossaryShort = hit => {
  const name = normalize(((hit && hit.boxType) || '').split(';')[0]).trim();
  if (!name) return 'Term';
  const key = Object.keys(GLOSSARY_SHORT).find(type => new RegExp('\\b' + type + '\\b', 'u').test(name));
  if (key) return GLOSSARY_SHORT[key];
  const box = Object.keys(RESULT_SHORT).find(type => new RegExp('\\b' + type + '\\b', 'u').test(name));
  return box ? RESULT_SHORT[box] : name.charAt(0).toUpperCase() + name.slice(1);
};
// Short names as labels, without periods (author, 2026-12-12).
const RESULT_SHORT = { proposition: 'Prop', principle: 'Prin', premise: 'Prem', identification: 'Ident', right: 'Right', disjunction: 'Disj', argument: 'Arg', diagnostic: 'Diag', dissolution: 'Diss' };
// The book's three families of boxes, as the Boxes page sorts them (author, 2026-12-12).
// The boxes in the argument's own order (author, 2026-12-12): what it takes in, what it proves, what it
// does to a view. All three together are the Boxes, as on the Boxes page.
const RESULT_FAMILIES = [['inputs', 'Inputs'], ['results', 'Results'], ['moves', 'Moves']];
const FAMILY_OF = { premise: 'inputs', definition: 'inputs', condition: 'inputs', disjunction: 'moves', argument: 'moves', diagnostic: 'moves', dissolution: 'moves' };
const resultFamily = hit => FAMILY_OF[resultType(hit)] || 'results';
const RESULT_ORDERS = [['book', 'Book order'], ['type', 'By type']];
const byHome = (a, b) => {
  const ca = parseInt(a.home, 10), cb = parseInt(b.home, 10);
  const na = Number.isNaN(ca) ? 1e4 : ca, nb = Number.isNaN(cb) ? 1e4 : cb;
  if (na !== nb) return na - nb;
  if ((a.home || '') !== (b.home || '')) return (a.home || '').localeCompare(b.home || '');
  const pa = sectionParts(a.homeSection), pb = sectionParts(b.homeSection);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) if ((pa[i] ?? -1) !== (pb[i] ?? -1)) return (pa[i] ?? -1) - (pb[i] ?? -1);
  return a.label.localeCompare(b.label);
};
// With nothing typed, the search panel offers browse lists.
// One order for the right panel everywhere (author, 2026-12-12): the passage first (what it proves, its
// words, its notation, its sources), then book-wide lookups, and the reader's own notes last.
// Named Results, what they are (author, 2026-12-13).
const HOME = [[BOXES_ICON, 'Results', 'results'], ['book-open', 'Glossary', 'glossary'], ['sigma', 'Symbols', 'symbol'], ['library', 'Bibliography', 'bibliography'], [MARGIN_ICON, 'Margin notes', 'note']];
// The panel's kinds (author, 2026-12-12): buttons under the search box. One at a time: a click lists
// every entry of that kind, and a search looks only there. None chosen, the panel gathers every kind
// from the section being read, with the reader's notes.
// Index beside the other lists (author, 2026-12-14).
const PANEL_KINDS = [['results', 'Results', BOXES_ICON], ['glossary', 'Glossary', 'book-open'], ['symbol', 'Symbols', 'sigma'], ['index', 'Index', INDEX_ICON]];
// Include numbered definitions alongside results. Individual proofs also
// appear in their own section, without changing the full Results filter.
const BOX_FOLDERS = new Set(['Result', 'Definition']);
const inSearchList = (block, kind) => kind === 'results'
  ? block.kind === 'reference' && BOX_FOLDERS.has(referenceKind(block.path))
  : block.kind === kind;
const CARD_ICONS = { footnote: '¹', glossary: 'book-open', index: INDEX_ICON, bibliography: 'library', symbol: 'sigma', reference: BOXES_ICON, note: MARGIN_ICON };
// The footnote mark is the book's own, a number in brackets, as on the website (author, 2026-12-05).
// Keep Obsidian's glyphs. A missing icon registration should never leave a blank button.
function appearanceIcon(button, name) {
  setIcon(button, name);
  if (button.querySelector('svg')) return;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  for (const [key, value] of Object.entries({ viewBox: '0 0 24 24', width: '16', height: '16', fill: 'none',
    stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    'aria-hidden': 'true', class: 'svg-icon' })) svg.setAttribute(key, value);
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', name === 'type' ? 'M4 7V4h16v3M12 4v16M9 20h6' :
    'M12 2a10 10 0 1 0 0 20c1.6 0 2.2-1.2 1.3-2.5-1.1-1.6 0-3.5 2-3.5H17c7 0 6.8-14-5-14ZM6 11h.1M9 7h.1M14 6.5h.1M18 10h.1');
  svg.append(path);
  button.replaceChildren(svg);
}

const drawIcon = (el, icon) => { if (/^[[¹]/.test(icon)) { el.setText(icon); el.addClass('inversion-text-icon'); } else setIcon(el, icon); };
const isNotePath = path => path.startsWith(`${NOTES}/`) && path.endsWith('.md');
const RESULT_CARD = /^Reference\/(?:Results|Arguments)\//u;
// Pages that open in the Notebook's column, to write in: the reader's notes and the report page (2026-12-15).
// A canvas the reader made: in My Notes, or at the top of the vault, where Obsidian used to put it.
const isCanvasPath = path => path.endsWith('.canvas') && (path.startsWith(`${NOTES}/`) || !path.includes('/'));
const canvasText = raw => {
  try { return (JSON.parse(raw).nodes || []).map(node => node.text || node.label || '').filter(Boolean).join('\n'); }
  catch { return ''; }
};
const isNotebookPage = path => isNotePath(path) || path === REPORTS;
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
// A page's footnotes by the number Obsidian shows: definitions ([^id]: text, with indented
// continuation lines), numbered in the order the text first cites them.
function footnoteTexts(source) {
  const defs = new Map();
  let current = null;
  for (const line of source.split(/\r?\n/u)) {
    const m = line.match(/^\[\^([^\]]+)\]:\s?(.*)$/u);
    if (m) { current = m[1]; defs.set(current, m[2]); continue; }
    if (current && /^(?: {2,}|\t)\S/u.test(line)) { defs.set(current, `${defs.get(current)}\n${line.trim()}`); continue; }
    current = null;
  }
  const order = [];
  const body = source.replace(/^\[\^[^\]]+\]:.*$/gmu, '');
  for (const m of body.matchAll(/\[\^([^\]]+)\]/gu)) if (defs.has(m[1]) && !order.includes(m[1])) order.push(m[1]);
  const byNumber = new Map();
  order.forEach((label, i) => byNumber.set(i + 1, defs.get(label)));
  return byNumber;
}

// Pandoc citations in footnote text, read from the key alone (the writing vault has no bibliography
// to look up): "[-@kripke1980]" -> "(1980)", "[@kripke1980, 12]" -> "(Kripke 1980, 12)",
// "@kripke1980" -> "Kripke (1980)"; "huntGray2003" names Hunt and Gray (author, 2026-12-13).
function citeParts(key) {
  const m = key.match(/^([a-zA-Z]+?)(\d{4}[a-z]?)$/u);
  if (!m) return { who: key, year: '' };
  const names = m[1].split(/(?=[A-Z])/u).map(n => n.charAt(0).toUpperCase() + n.slice(1));
  const who = names.length > 2 ? `${names[0]} et al.` : names.join(' and ');
  return { who, year: m[2] };
}
function tidyCitations(text) {
  return String(text || '')
    .replace(/\[((?:[^\[\]]*?-?@[a-zA-Z][\w]*[^\[\]]*?)+)\]/gu, (whole, inner) => {
      const parts = inner.split(/\s*;\s*/u).map(part => {
        const c = part.match(/^(.*?)(-?)@([a-zA-Z]\w*)(.*)$/u);
        if (!c) return part;
        const { who, year } = citeParts(c[3]);
        const rest = c[4].replace(/^\s*,\s*/u, ', ');
        return `${c[1]}${c[2] ? year || who : `${who} ${year}`.trim()}${rest}`;
      });
      return `(${parts.join('; ')})`;
    })
    .replace(/(^|[\s(])@([a-zA-Z]\w*\d{4}[a-z]?)/gu, (whole, lead, key) => { const { who, year } = citeParts(key); return `${lead}${who} (${year})`; });
}

function isPageFooter(el) {
  const text = normalizeSpace(el.textContent);
  return text.length < 240 && /^←|→$/u.test(text) && el.querySelectorAll('a').length > 0 && el.querySelectorAll('a').length <= 2
    && !el.querySelector('.callout, blockquote, h1, h2, h3, h4, h5, h6');
}
function normalizeSpace(text) { return String(text || '').normalize('NFKC').replace(/\s+/gu, ' ').trim(); }
// ---------- New editions (author, 2026-12-12: one update per release, tied to the DOI) ----------
// The reader vault's repository carries edition.json in the plugin folder: the release version and
// a hash of every book file. When GitHub has a newer release, Contents offers the update; it
// fetches only the files that changed, never replaces a book page the reader edited, and never
// touches My Notes, My Research or the reader's settings. Text files hash with uniform line
// endings, as sync-reader-repo.cjs does.
const EDITION_FILE = 'edition.json';
const CYCLE_PAGE = /(^|\/)4\.6 Singularity\.md$/u;
const EDITION_TEXT = /\.(md|css|js|json|txt|svg|cff|yml|yaml|bib)$/iu;
// A page the reader changed (a translation, their own wording) is never replaced: the new
// edition's page goes beside it in this folder, with a list of what the book changed.
const EDITION_UPDATES = 'My Research/New edition';
const READERS_OWN = /^(My Notes|My Research|My Reports|\.trash)(\/|$)/u;
async function editionHash(path, buffer) {
  let bytes = buffer;
  if (EDITION_TEXT.test(path)) bytes = new TextEncoder().encode(new TextDecoder().decode(buffer).replace(/\r\n/gu, '\n')).buffer;
  const digest = await crypto.subtle.digest('SHA-1', bytes);
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}
const versionParts = v => String(v || '').replace(/^v/iu, '').split('.').map(n => parseInt(n, 10) || 0);
function isNewerEdition(a, b) {
  const x = versionParts(a), y = versionParts(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
  return false;
}
// How alike two passages read, by shared words (Dice): a note whose paragraph was reworded follows it.
function passageLikeness(a, b) {
  const words = t => normalizeSpace(t).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 2);
  const x = words(a), y = words(b);
  if (!x.length || !y.length) return 0;
  const pool = new Map();
  y.forEach(w => pool.set(w, (pool.get(w) || 0) + 1));
  let shared = 0;
  for (const w of x) if (pool.get(w)) { shared++; pool.set(w, pool.get(w) - 1); }
  return (2 * shared) / (x.length + y.length);
}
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
  return { path, page: meta.page, line: Number(meta.line) || 0, key: meta.passage || '', quote: meta.quote || '', mark: meta.mark || '', highlight: meta.highlight === 'true' || Boolean(meta.mark), created: meta.created || '', text: match[2].trim() };
}
// Highlights and quoted notes (author, 2026-12-12): `mark` holds the words the reader selected;
// `highlight` draws them highlighted. The book's page never changes, so new editions still update it.
function noteFile({ page, line, key, quote, mark, highlight, created, text }) {
  const title = page.split('/').pop().replace(/\.md$/u, '');
  return ['---', `book: ${JSON.stringify(`[[${title}]]`)}`, `page: ${JSON.stringify(page)}`, `line: ${line}`,
    `passage: ${JSON.stringify(key)}`, `quote: ${JSON.stringify(quote)}`,
    ...(mark ? [`mark: ${JSON.stringify(mark)}`] : []), ...(highlight ? ['highlight: true'] : []),
    `created: ${JSON.stringify(created)}`, '---', '', text || '', ''].join('\n');
}
const isBareHighlight = note => note.highlight && !note.text;
// Wraps the first run of `words` in the block's own text (not its margin) in <mark> elements.

function paintWords(block, words, cls, onClick, onHover) {
  const pattern = words.trim().split(/\s+/u).map(w => w.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')).join('\\s+');
  if (!pattern) return false;
  const nodes = [];
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, {
    acceptNode: node => node.parentElement && node.parentElement.closest('.inversion-margin, .inversion-note-mark, .inversion-margin-add, .footnote-ref, sup')
      ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  let all = '';
  for (let node = walker.nextNode(); node; node = walker.nextNode()) { nodes.push({ node, start: all.length }); all += node.nodeValue; }
  const found = new RegExp(pattern, 'u').exec(all);
  if (!found) return false;
  const from = found.index, to = from + found[0].length;
  for (const { node, start } of nodes) {
    const end = start + node.nodeValue.length;
    if (end <= from || start >= to) continue;
    let piece = node;
    if (from > start) piece = piece.splitText(from - start);
    if (to < end) piece.splitText(to - Math.max(from, start));
    const mark = document.createElement('mark');
    mark.className = cls;
    if (onHover) onHover(mark);
    if (onClick) mark.addEventListener('click', onClick);
    piece.replaceWith(mark);
    mark.appendChild(piece);
  }
  return true;
}
// Reading settings: each reader's own, kept in the plugin's data. Null means the book's default.
const READING = {
  width: { min: 420, max: 1400, step: 40, unit: 'px', base: 704 },
  // The margin's note cards: its outer edge drags too (author, 2026-12-12).
  margin: { min: 160, max: 480, step: 10, unit: 'px', base: 230 },
};
// Text sizes, stepped with − and + around the number (author, 2026-12-07: 14 was too small; room to go larger).
const SIZES = [15, 16, 17, 18, 20, 22, 24];
// The margin column past the frame: 14px gap, then the note cards (230px unless the reader drags
// the margin's edge; theme.css reads --book-margin-width).
const MARGIN_GAP = 14;
const BASE_SIZE = 16;
// The reader's notes have their own size, a step scale on the text's (author, 2026-12-20).
const NOTE_SCALES = [0.85, 0.92, 1, 1.1, 1.2, 1.35, 1.5];
const noteStep = scale => NOTE_SCALES.reduce((best, s, i) => Math.abs(s - scale) < Math.abs(NOTE_SCALES[best] - scale) ? i : best, 0);
const sizeStep = size => SIZES.reduce((best, s, i) => Math.abs(s - size) < Math.abs(SIZES[best] - size) ? i : best, 0);
// Reader themes: key, name, Obsidian mode, and the sample's page, accent and ink. The drop-down
// holds them in a dark column and a light column, each under its moon or sun; every theme has its own name (Procyon is Quill's dark
// side). Occam is Hex's dark theme;
// Stoa is the website's cool light theme, with no dark half (author, 2026-12-11).
const OBSIDIAN_THEME = ['obsidian', 'Obsidian', 'dark', '#1e1e1e', '#8a5cf5', '#dadada'];
const OBSIDIAN_LIGHT = ['obsidian-light', 'Obsidian', 'light', '#ffffff', '#8a5cf5', '#222222'];
const NATIVE_THEMES = { dark: OBSIDIAN_THEME, light: OBSIDIAN_LIGHT };
const THEMES = [
  ['procyon-dark', 'Procyon', 'dark', '#141414', '#b29154', '#bcbdbf'],
  ['procyon-light', 'Quill', 'light', '#fffcf2', '#805b14', '#282924'],
  // Procyon Light: the website's first light look, Procyon's dark panels around a white page with the darker gold (author, 2026-12-20).
  ['procyon-paper', 'Procyon Light', 'light', '#ffffff', '#916600', '#1a1a1a'],
  ['occam', 'Occam', 'dark', '#191c20', '#7fb5b0', '#cdd3d9'],
  // Stoa: the original, a near-black frame around a pale column (author, 2026-12-20).
  ['stoa-light', 'Stoa', 'light', '#0d0f12', '#5d6e7d', '#e8ebed'],
  // The Cave: Plato's, as Mary's Room and Tabula Rasa name theirs (author, 2026-12-14).
  ['cave', 'The Cave', 'dark', '#1a1a19', '#e07b3c', '#d2cfc8'],
  ['abyss', 'Abyss', 'dark', '#000000', '#a6a6a6', '#c9c9c9'],
  ['cosmos', 'Cosmos', 'dark', '#0a0b18', '#a78bfa', '#2dd4bf'],
  ['nebula', 'Nebula', 'dark', '#100e1e', '#ec5aa4', '#e3def2'],
  // Lyceum: forest green and brass. Reach: high contrast in the dark, partner of Access (author, 2026-12-15).
  ['lyceum', 'Lyceum', 'dark', '#0f1a16', '#8ccf9f', '#d3ddd4'],
  // Trials for the author to whittle down (2026-12-15): Twin Earth to Neurath’s Boat, Diotima, Heraclitus.
  ['twin-earth', 'Twin Earth', 'dark', '#27324a', '#82cfe6', '#dde4f0'],
  ['blue-sky', 'Blue Sky', 'dark', '#131f33', '#5b9bd5', '#d8e2f0'],
  ['thales', 'Thales', 'dark', '#121c27', '#d98a5a', '#dde4ea'],
  ['neurath', 'Neurath’s Boat', 'dark', '#1b1e20', '#2dc4b6', '#d5dadb'],
  ['reach', 'High Contrast', 'dark', '#000000', '#7db4ff', '#ffffff'],
  ['scroll', 'Scroll', 'light', '#f4e6c9', '#764716', '#392b1e'],
  ['spinoza', 'Spinoza', 'light', '#f3f7ef', '#1c6248', '#173229'],
  ['natura', 'Natura', 'light', '#f6f8ef', '#326448', '#25372b'],
  ['marys-room', 'Mary\'s Room', 'light', '#f7f7f5', '#6b2322', '#1a1a1a'],
  ['tabula-rasa', 'Tabula Rasa', 'light', '#ffffff', '#1a1a1a', '#1a1a1a'],
  ['diotima', 'Diotima', 'light', '#fdf6f7', '#943d58', '#3a2430'],
  // Heraclitus, Enlightenment, Postmodern, Electron, Symposium and Salon retired (author, 2026-12-20).
  // Access: high contrast for low vision, from the family's High Contrast (author, 2026-12-11).
  ['access', 'High Contrast', 'light', '#ffffff', '#0b4fa8', '#0a0a0a'],
  OBSIDIAN_THEME,
  OBSIDIAN_LIGHT,
];
// Matched rows below Obsidian.
const THEME_PAIRS = [
  // Stoa and Lyceum taken out for now (author, 2026-12-20).
  // Thales after Occam and Nebula higher, so Thales and The Cave, both orange, sit apart (author, 2026-12-20).
  // Procyon Light pairs with Procyon and is the light default; Quill keeps its own row (author, 2026-12-20).
  ['procyon-dark', 'procyon-paper'],
  [null, 'procyon-light'],
  ['abyss', 'tabula-rasa'],
  ['occam', null],
  ['thales', null],
  ['nebula', 'diotima'],
  [null, 'natura'],
  // Scroll retired into Quill (author, 2026-12-20).
  ['cave', null],
  [null, 'marys-room'],
  ['reach', 'access'],
];
function pickerThemes(mode, current) {
  const dark = mode === 'dark';
  const ids = THEME_PAIRS.map(pair => pair[dark ? 0 : 1]).filter(Boolean);
  // Keep a saved legacy selection visible without displacing either member of a pair.
  const saved = THEMES.find(t => t[0] === current && t[2] === mode);
  if (saved && saved !== NATIVE_THEMES[mode] && !ids.includes(current)) ids.push(current);
  return ids.map(id => THEMES.find(t => t[0] === id));
}
// Each theme as four small squares, as in Dash's theme picker (author, 2026-12-12: "the little
// colours look a lot better"): its paper, two surfaces a step toward its ink, and its accent.
const themeSwatch = (parent, [, , , page, accent, ink]) => {
  const swatch = parent.createSpan({ cls: 'inversion-theme-swatch', attr: { 'aria-hidden': 'true' } });
  for (const tone of [page, `color-mix(in srgb, ${page} 88%, ${ink})`, `color-mix(in srgb, ${page} 76%, ${ink})`, accent]) swatch.createSpan().style.background = tone;
};
// In the picker each row is a small preview of its theme: its own page, its own text colour, and
// its four squares (author, 2026-12-14: keep the squares; tell dark from light at a glance).
const THEME_INK = {
  obsidian: '#dadada', 'obsidian-light': '#222222', 'procyon-dark': '#bcbdbf', 'procyon-light': '#282924', 'procyon-paper': '#1a1a1a',
  occam: '#e1e5e9', cave: '#d6cfbc', abyss: '#c9c9c9', cosmos: '#d9d8f0', nebula: '#e3def2', lyceum: '#d3ddd4', reach: '#ffffff', 'twin-earth': '#dde4f0', 'blue-sky': '#d8e2f0', thales: '#e0e6dc', symposium: '#ebdeda', neurath: '#d5dadb', diotima: '#3a2430', heraclitus: '#233934',
  'stoa-light': '#e8ebed', scroll: '#392b1e', spinoza: '#173229', natura: '#25372b',
  'marys-room': '#1a1a1a', 'tabula-rasa': '#1a1a1a', access: '#0a0a0a',
};
const themePreview = (item, entry) => {
  const [key, , mode, page] = entry;
  item.addClass('is-preview');
  item.style.setProperty('--tp', page);
  item.style.setProperty('--ti', THEME_INK[key] || (mode === 'dark' ? '#dadada' : '#1a1a1a'));
  item.style.setProperty('--ta', entry[4]);
  themeSwatch(item, entry);
  // The row is the page colour, so the page square goes: three squares (author, 2026-12-14).
  item.querySelector('.inversion-theme-swatch > span')?.remove();
};
// Each typeface by its own name (author, 2026-12-07). Verdana ships with Windows and macOS.
const FACES = [
  ['book', 'Source Serif', '"MathFallback", "Source Serif 4", Georgia, serif'],
  ['classic', 'Georgia', '"MathFallback", Georgia, "Times New Roman", serif'],
  ['palatino', 'Palatino', '"MathFallback", "Palatino Linotype", "Book Antiqua", Palatino, serif'],
  // Atkinson Hyperlegible, made for low-vision readers, travels with the plugin (author, 2026-12-11).
  ['atkinson', 'Atkinson', '"MathFallback", "Atkinson Hyperlegible", Verdana, sans-serif'],
  ['sans', 'Verdana', '"MathFallback", Verdana, Geneva, "DejaVu Sans", sans-serif'],
];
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

// Maths spans pass through untouched: $t_*$ lost its star once and broke the formula (author, 2026-12-12).
function plain(text) {
  return text.split(/(\$[^$]+\$)/u).map((part, i) => i % 2 ? part : part.replace(/!?(\[([^\]]+)\])\([^)]+\)/g, '$2')
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, target, label) => label || target)
    .replace(/<[^>]+>/g, '').replace(/[*`]/g, '').replace(/\\&/g, '&')).join('').replace(/\s+/g, ' ').trim();
}

const normalize = text => text.normalize('NFKC').toLowerCase();

// A glossary term shows beside a section only where the section uses it as the book's term
// (author, 2026-12-13): it links the term's card or entry, the term's box or home is in the
// section, the prose italicises it as a working word (*exist*, *holds*), or the term is a name of
// two or more words. One ordinary word in plain prose ("no one will know") no longer counts.
const termName = label => label.split(' · ')[0].replace(/\s*\([^)]*\)/gu, '').trim();
const termStem = word => {
  const w = word.toLowerCase();
  for (const end of ['ations', 'ation', 'utions', 'ution', 'itions', 'ition', 'ments', 'ment', 'ences', 'ence', 'ances', 'ance', 'ings', 'ing', 'ied', 'ies', 'ed', 'es', 's', 'e']) {
    if (w.endsWith(end) && w.length - end.length >= 5) return w.slice(0, -end.length);
  }
  return w;
};
const sameWord = (a, b) => {
  const x = termStem(a), y = termStem(b);
  return x === y || (Math.min(x.length, y.length) >= 6 && (x.startsWith(y) || y.startsWith(x)));
};
// Italicised words in the prose, leaving out footnotes, formulas and a box's Depends on / Feeds into lines.
const italicWords = raw => {
  const text = raw.split(/\r?\n/u)
    .filter(line => !/^\[\^[^\]]+\]:/u.test(line) && !/^[>\s]*\**\s*(?:Depends on|Feeds into)\b/iu.test(line))
    .join('\n').replace(/\$[^$]+\$/gu, ' ')
    .replace(/\*\*\*([^*\n]+?)\*\*\*/gu, '*$1*').replace(/\*\*([^*\n]+?)\*\*/gu, '$1');
  const words = [];
  for (const m of text.matchAll(/(?<![*\p{L}\p{N}])([*_])(?!\s)([^*_\n]+?)(?<!\s)\1(?![*\p{L}\p{N}])/gu)) words.push(...(plain(m[2]).match(/\p{L}+/gu) || []));
  return words;
};
function glossaryTermsFor({ raw, glossary, cards = [], linked = new Set(), anchors = [], here = () => false }) {
  const text = raw.split(/\r?\n/u).filter(line => !/^\[\^[^\]]+\]:/u.test(line)).join('\n').replace(/\[\^[^\]]+\]/gu, ' ');
  const words = ` ${plain(text).toLowerCase()} `;
  const prose = words.match(/\p{L}+/gu) || [];
  const italics = italicWords(text);
  const escape = text => text.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&');
  return glossary.filter(b => {
    const name = termName(b.label);
    if (name.length <= 3) return false;
    const lower = name.toLowerCase();
    if (anchors.some(anchor => anchor.toLowerCase().includes(lower))) return true;
    const card = cards.find(c => c.label.toLowerCase() === lower);
    if (card && (linked.has(card.path) || here(card.homeSection))) return true;
    const home = (b.snippet || '').match(/\b(?:Defined|Established|Introduced|Stated)\b[^§]{0,40}((?:§\s?[\dA-Z]+(?:\.\d+)*[^§]{0,30}){1,3})/u);
    // Its home counts only where the section's own prose uses the word, not only a footnote.
    const used = /[\s-]/u.test(name) ? words.includes(lower) : prose.some(word => sameWord(word, name));
    if (used && home && [...home[1].matchAll(/§\s?([\dA-Z]+(?:\.\d+)*)/gu)].some(m => here(m[1]))) return true;
    if (/[\s-]/u.test(name)) return new RegExp(`[^\\p{L}]${escape(lower)}(?:s|es)?[^\\p{L}]`, 'u').test(words);
    return italics.some(word => sameWord(word, name));
  });
}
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
// Author search joins citation keys, never the proximity of a name and a note.
function citationName(s) {
  return s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}
function citedAuthors(bib) {
  const names = new Map(), works = new Map(), links = new Map();
  for (const raw of bib.split(/^@\w+\{/m).slice(1)) {
    const key = raw.split(',')[0].trim();
    const fields = Object.fromEntries([...raw.matchAll(/^\s*(\w+)\s*=\s*\{(.*)\},?\s*$/gm)].map(m=>[m[1],m[2].replace(/[{}]/g,'')]));
    // A Bibliography card links to its source (author, 2026-12-18).
    const link = fields.doi ? 'https://doi.org/' + fields.doi.replace(/^https?:\/\/(dx\.)?doi\.org\//i,'') : fields.url;
    if (link && /^https?:\/\//i.test(link)) links.set(key,link);
    if (!fields.title || !fields.author) continue;
    const work = {key,title:fields.title,year:fields.year||'',authors:fields.author.replace(/ and /g,' · '),places:[]};
    works.set(key,work);
    for (const person of fields.author.split(/\s+and\s+|;\s*/)) {
      const [last,...rest] = person.split(',').map(x=>x.trim());
      const name = rest.length ? rest.join(' ')+' '+last : person.trim();
      const surname = rest.length ? last : name.split(' ').at(-1);
      const tokens = citationName(name).split(' ');
      for (const alias of new Set([name,person,surname,tokens[0]+' '+surname].map(citationName))) {
        if (!alias) continue;
        if (!names.has(alias)) names.set(alias,new Map());
        const matches=names.get(alias);
        if (!matches.has(name)) matches.set(name,{name,surname,works:[]});
        matches.get(name).works.push(work);
      }
    }
  }
  return {names,works,links};
}
function authorResults(index,query) {
  const q=citationName(query);
  if (!index || q.length<2) return [];
  const found=index.names.get(q);
  if (!found) return [];
  return [...found.values()].map(a=>({...a,works:a.works.filter(w=>w.places.length).sort((a,b)=>a.year.localeCompare(b.year)||a.title.localeCompare(b.title))}))
    .filter(a=>a.works.length).sort((a,b)=>b.works.length-a.works.length);
}
function authorCards(root,authors,visit,more) {
  const add=(p,tag,text,cls)=>{
    const el=p.ownerDocument.createElement(tag);
    if (text) el.textContent=text;
    if (cls) el.className=cls;
    p.appendChild(el);return el;
  };
  for (const author of authors) {
    const group=add(root,'section','','iog-cited');
    add(group,'strong',author.name,'iog-person');
    add(group,'div','Works cited','iog-caption');
    for (const work of author.works) {
      const box=add(group,'details','','iog-work');
      const header=add(box,'summary');
      add(header,'span',work.title);
      add(header,'small',work.year);
      add(box,'div',work.authors,'iog-by');
      for (const place of work.places) {
        const btn=add(box,'button',place.label,'iog-place');
        btn.type='button';btn.title=place.context||place.label;
        btn.onclick=()=>visit(place);
      }
      if (more) more(box,work,add);
    }
  }
}
async function citationCatalogue(vault,dir) {
  for (const path of ['AI/references.bib',dir && dir+'/references.bib']) {
    if (!path) continue;
    try {
      if (await vault.adapter.exists(path)) return citedAuthors(await vault.adapter.read(path));
    } catch (error) { console.warn('Unable to read author catalogue',path,error); }
  }
  return null;
}
function collectBookCitations(index,file,raw) {
  if (!index) return;
  const lines=raw.split(/\r?\n/);
  if (file.path===BIBLIOGRAPHY) {
    lines.forEach((s,i)=>{
      const work=index.works.get(s.trim().match(/^\^ref-(\S+)/)?.[1]);
      if (work) work.entry={path:file.path,line:Math.max(0,i-1)};
    });
    return;
  }
  if (!/^\d+\. /u.test(file.path)||file.path.includes('/Drafts/')||file.path.startsWith('15. Back Matter/')) return;
  let label=file.basename;
  const refs=new Map();
  lines.forEach((s,i)=>{
    if (/^#{1,6} /.test(s)) label=s.replace(/^#+\s+/,'').replace(/\*+/g,'');
    if (/^\[\^[^\]]+\]:/.test(s)) return;
    for (const m of s.matchAll(/\[\^([^\]]+)\]/g)) if(!refs.has(m[1])) refs.set(m[1],{label,line:i});
  });
  label=file.basename;
  lines.forEach((s,i)=>{
    if (/^#{1,6} /.test(s)) label=s.replace(/^#+\s+/,'').replace(/\*+/g,'');
    if (!s.includes('Bibliography#^ref-')&&!s.includes('@')) return;
    const origin=refs.get(s.match(/^\[\^([^\]]+)\]:/)?.[1]);
    for(const m of s.matchAll(/\[\[Bibliography#\^ref-([^|\]]+)(?:\|([^\]]*))?\]\]|(?:^|[^\p{L}\p{N}_])@([\w.:/-]+)/gu)) {
      const work=index.works.get(m[1]||m[3]?.replace(/[.:]+$/,''));
      if(!work)continue;
      const line=origin?.line??i;
      if(work.places.some(p=>p.path===file.path&&p.sourceLine===i))continue;
      const num=origin?' · footnote':/^\d+$/.test(m[2])?' · citation '+m[2]:'';
      const title=(file.path.startsWith('14. Appendices/')&&label!==file.basename?file.basename.split(' - ')[0]+' · ':'')+(origin?.label||label);
      work.places.push({path:file.path,line,sourceLine:i,context:s.slice(0,350),label:(/^\d+\./.test(title)?'§':'')+title+num});
    }
  });
}
function finishCitations(index) {
  if(index)for (const w of index.works.values()) w.places.sort((a,b)=>a.path.localeCompare(b.path,'en',{numeric:true})||a.line-b.line);
  return index;
}

function searchBlocks(path, title, raw, resolve) {
  const blocks = [];
  const add = (label, text, line, kind) => {
    const snippet = plain(text);
    blocks.push({ path, label, snippet, line, kind, key: searchWords(label).join(' '), body: normalize(snippet) });
  };
  // A named-result page is one entry: its name, then the box text without the header line. The
  // box ends at its Stated at line; the page's Glossary copy below it is not read (author, 2026-12-12).
  if (REFERENCE.test(path)) {
    const lines = raw.replace(/^﻿?---\r?\n[\s\S]*?\r?\n---\r?\n/u, '').split(/^Stated at /mu)[0].split(/\r?\n/u)
      .map(line => line.replace(/^>\s?/u, ''))
      .filter(line => line.trim() && !/^\[!/u.test(line) && !/^\*\*.+\*\*\s*·/u.test(line) && !/^Stated at /u.test(line));
    // A file name cannot hold a slash, so the card for **Type / Token** is saved as Type - Token.md.
    // Its own headword names it when the two differ only in punctuation (author, 2026-12-21).
    const squash = s => String(s).toLowerCase().replace(/[^a-z0-9]+/gu, '');
    const headword = ((raw.match(/^>?\s*\*\*(.+?)\*\*\s*·/mu) || [])[1] || '').replace(/^[*_]+|[*_]+$/gu, '').trim();
    const name = headword && headword !== title && squash(headword) === squash(title) ? headword : title;
    add(name, lines.join(' '), 0, 'reference');
    // Retain the full searchable text and any explicitly qualified routes.
    const statement = lines.filter(line => !/^\*\*(?:Depends on|Feeds into|Used by):\*\*/iu.test(line));
    if (statement.length !== lines.length) blocks[blocks.length - 1].statement = plain(statement.join(' '));
    blocks[blocks.length - 1].dependsOn = dependencyLinks(raw);
    blocks[blocks.length - 1].cardSection = raw.match(/^Stated at \[?(§\d+(?:\.\d+)*)/mu)?.[1];
    const type = raw.match(/^>?\s*\*\*.+?\*\*\s*·\s*\*([^*]+)\*/mu);
    if (type) blocks[blocks.length - 1].boxType = type[1].trim();
    const callout = raw.match(/^>\s*\[!([a-z]+)\]/mu);
    if (callout && callout[1] === 'argument') blocks[blocks.length - 1].boxType = 'Argument';
    // Where the result is stated: its chapter (folder) and section number, for the Results list.
    const stated = raw.match(/^Stated at \[(?:§\s?([\dA-Z.]+))?[^\]]*\]\(\.\.\/\.\.\/([^/)]+)\//mu);
    if (stated) {
      try { blocks[blocks.length - 1].home = decodeURIComponent(stated[2]); } catch { blocks[blocks.length - 1].home = stated[2]; }
      blocks[blocks.length - 1].homeSection = (stated[1] || '').replace(/\.$/u, '');
    }
    return blocks;
  }
  add(title, '', 0, 'heading');
  if (path === CONTENTS) return blocks;
  // Index lines read "Term, [§1.2](…), …; *see also* …": the term is the label.
  if (path === INDEX) {
    // The writing vault's Index carries wiki-links ([[5.14 Morality#5.14.5 Conclusions|§5.14.5]]);
    // the export's carries markdown links. Read a §-labelled wiki-link as the same link, so an
    // Index card lists its places in both vaults; Appendix and Chapter places count too (author, 2026-12-05: "Trolley problem" came up
    // with nothing to open). A target the vault can't resolve stays as it was.
    const wikiToLink = line => (resolve ? line.replace(/\[\[([^\]|]+)\|((?:§|Appendix |Chapter )[^\]]+)\]\]/gu, (whole, target, label) => {
      const hash = target.indexOf('#');
      const where = resolve((hash < 0 ? target : target.slice(0, hash)).trim());
      return where ? `[${label}](../${where}${hash < 0 ? '' : target.slice(hash)})` : whole;
    }) : line);
    // Frontmatter lines are blanked, not cut, so line numbers still match the page.
    const front = (raw.match(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/u) || [''])[0];
    (front.replace(/[^\n]/gu, '') + raw.slice(front.length)).split(/\r?\n/u).map(wikiToLink).forEach((line, i) => {
      if (!line.trim() || /^#/u.test(line)) return;
      const term = indexTerm(line);
      if (!term) return;
      add(term, line.slice(term.length), i, 'index');
      // The places the book takes the term up, each a direct link, and its cross-references.
      const entry = blocks[blocks.length - 1];
      entry.places = [...line.matchAll(/\[((?:§|Appendix |Chapter )[^\]]+)\]\(([^)]+)\)/gu)].map(([, label, target]) => {
        const { path: where, heading } = splitLink(target, '15. Back Matter');
        const number = (label.match(/^§\s?[\dA-Z]+(?:\.\d+)*/u) || [label])[0];
        const name = heading || where.split('/').pop().replace(/\.md$/u, '');
        return { label: number, path: where, heading, title: name.replace(/^[\d.]+\s+/u, '') };
      }).filter((place, k, all) => all.findIndex(p => p.path === place.path && p.heading === place.heading) === k);
      const also = line.match(/(?:^|[,;]\s*)\*?see(?: also)?\*?\s+(.+)$/iu);
      entry.seeAlso = also ? [...new Set(also[1].split(/;|\bsee also\b/iu)
        .map(name => plain(name).replace(/,?\s*§\s?[\dA-Z]+(?:\.\d+)*/gu, '').replace(/[\s,.]+$/u, '').trim())
        .filter(Boolean))] : [];
    });
    // A heading many sections share ("The Debate", "Conclusions") says nothing alone:
    // lead with its section, "Healthcare · The Debate".
    const places = blocks.flatMap(block => block.places || []);
    const pages = new Map();
    for (const p of places) if (p.heading) (pages.get(p.title) || pages.set(p.title, new Set()).get(p.title)).add(p.path);
    for (const p of places) if (p.heading && pages.get(p.title).size > 1) p.title = `${p.path.split('/').pop().replace(/\.md$/u, '').replace(/^[\d.]+\s+/u, '')} · ${p.title}`;
    return blocks;
  }

  let heading = title;
  let start = 0;
  let lines = [];
  // Footnotes (author, 2026-12-05): numbered as Obsidian numbers them, by first citation, and
  // tied to the line that cites them, so a footnote card opens the page at its passage.
  const footnoteNumber = new Map();
  const citedAt = new Map();
  raw.split(/\r?\n/u).forEach((line, i) => {
    if (/^\[\^[^\]]+\]:/u.test(line)) return;
    for (const m of line.matchAll(/\[\^([^\]]+)\]/gu)) if (!footnoteNumber.has(m[1])) { footnoteNumber.set(m[1], footnoteNumber.size + 1); citedAt.set(m[1], i); }
  });
  const flush = () => {
    if (!lines.length) return;
    const text = lines.join(' ');
    const footnote = text.match(/^\[\^([^\]]+)\]:\s*(.*)$/u);
    if (footnote && footnoteNumber.has(footnote[1])) {
      const n = footnoteNumber.get(footnote[1]);
      add(`Footnote ${n} · ${appendixLabel(title)}`, footnote[2], citedAt.get(footnote[1]), 'footnote');
      Object.assign(blocks[blocks.length - 1], { key: '', number: n, full: plain(footnote[2]), raw: footnote[2] });
      lines = [];
      return;
    }
    const term = path === GLOSSARY && text.match(/^\*{2,3}(.+?)\*{2,3}\s*·\s*(.*)$/u);
    // Symbols: "**$\Box$** · *Necessity operator* · meaning". Found by character or by name.
    const symbol = path === SYMBOLS && text.match(/^\*\*(.+?)\*\*\s*·\s*\*([^*]+)\*\s*·?\s*(.*)$/u);
    // Bibliography: "Authors. Year. Title…" then a "^ref-…" line.
    const source = path === BIBLIOGRAPHY && text.replace(/\s*\^ref-\S+\s*$/u, '').match(/^(.+?)\.\s+((?:\d{4}[a-z]?|n\.d\.|forthcoming)(?:\/\d{4})?)\.\s+(.*)$/u);
    // The entry's type ("*Concept.*", "*Theorem.*") comes off the front of the meaning and rides
    // as a tag beside the name, so the card opens on what the word means (author, 2026-12-05).
    // A condition or modal headword carries its symbol, as boxes do: "**Necessity** · **□** · *Definition.*" (author, 2026-12-12).
    const sym = term && term[2].match(/^\*\*([^*]+)\*\*\s*·\s*(.*)$/u);
    const label = term && (sym ? `${plain(term[1])} · ${sym[1]}` : plain(term[1]));
    const meaning = term && (sym ? sym[2] : term[2]);
    const typed = term && meaning.match(/^\*([^*]+?)\.?\*\s*(.*)$/u);
    if (term && typed && !/^see\b/iu.test(typed[1])) {
      add(label, typed[2], start, 'glossary');
      blocks[blocks.length - 1].boxType = typed[1].trim();
    } else if (term) add(label, meaning, start, 'glossary');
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
        ref: (text.match(/\^ref-(\S+)\s*$/u) || [])[1] || '', raw: text.replace(/\s*\^ref-\S+\s*$/u, ''),
      });
    } else if (path === BIBLIOGRAPHY && /\s\^ref-\S+\s*$/u.test(text)) {
      // Date ranges and unattributed works still have stable bibliography anchors.
      const full = plain(text.replace(/\s*\^ref-\S+\s*$/u, '').replace(/\\\./gu, '.'));
      // A cut label ends on its last whole word, never on "Effort.…" (author, 2026-12-18).
      const label = full.length > 88 ? full.slice(0, 85).replace(/\s+\S*$/u, '').replace(/[\s.,;:]+$/u, '') + '…' : full;
      add(label, full, start, 'bibliography');
      Object.assign(blocks[blocks.length - 1], { full, snippet: full.slice(label.replace(/…$/u, '').length).replace(/^[\s.,;:]+/u, ''),
        ref: (text.match(/\^ref-(\S+)\s*$/u) || [])[1] || '', raw: text.replace(/\s*\^ref-\S+\s*$/u, '') });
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

// A theorem, lemma or corollary box shows its preprint label between its name and its type:
// **Nature is necessary** · PT19 · *Theorem*. Added at render time; the manuscript header is
// untouched, because the build and check scripts parse "**Name** · *Kind*" (author, 2026-12-11).
const LABELLED_BOXES = new Set(['theorem', 'lemma', 'corollary']);
// Every other box shows its book code the same way: **Name** · Prem 4 · *Premise* (author, 2026-12-13).
// The codes come from project-files/ids/book-codes.json; an argument is filed under its own name,
// the part after the result it argues for ("Change is necessarily possible · The Lift").
const BOOK_CODE = /^[A-Z][A-Za-z]* \d+$/u;
// Names are compared as the export compares them (nameKey in lib/preprint-result-labels.cjs): a card's
// file name turns ":" into "-", so the two count as the same.
const bookCodeKey = name => String(name).normalize('NFC').replace(/[*_]/gu, '').replace(/:/gu, '-').trim().toLowerCase();
const bookCodeFor = (codes, name) => {
  if (!codes || !name) return '';
  const own = key => (Object.hasOwn(codes, key) ? codes[key] : '');
  const code = own(bookCodeKey(name)) || (name.includes(' · ') ? own(bookCodeKey(name.split(' · ').pop())) : '');
  return BOOK_CODE.test(code) ? code : '';
};
const bookCodeMap = json => {
  if (!json || !Array.isArray(json.entries)) return null;
  const codes = Object.fromEntries(json.entries.filter(e => e && e.name && e.code).map(e => [bookCodeKey(e.name), e.code]));
  // A short name ("Bilateral Frame") carries the code of the box it stands for.
  for (const [alias, name] of Object.entries(json.aliases || {})) {
    const code = codes[bookCodeKey(name)];
    if (code && !Object.hasOwn(codes, bookCodeKey(alias))) codes[bookCodeKey(alias)] = code;
  }
  // Which name an alias stands for, so a dependency phrase can open its card (not a code key).
  Object.defineProperty(codes, 'aliasOf', { value: { ...(json.aliases || {}) }, enumerable: false });
  return codes;
};
// Preprint labels read in the book codes' style (author, 2026-12-13): T4p is THM 4, L3p LEM 3,
// C1p COR 1, T2.5p THM 2.5. The data keeps the preprint form; only what the reader sees changes.
const PREPRINT_SHOWN = { T: 'THM', L: 'LEM', C: 'COR' };
const shownLabel = code => {
  const m = String(code || '').match(/^([TLC])(\d+(?:\.\d+)?)p$/u);
  return m ? `${PREPRINT_SHOWN[m[1]]} ${m[2]}` : String(code || '');
};
function labelBoxHeaders(el, labels, codes) {
  const callouts = [...(el.matches && el.matches('.callout') ? [el] : []), ...el.querySelectorAll('.callout')];
  for (const callout of callouts) {
    const type = (callout.getAttribute('data-callout') || '').toLowerCase();
    const first = callout.querySelector('.callout-content > p');
    const name = first && first.firstElementChild;
    if (!name || name.tagName !== 'STRONG' || first.querySelector('.inversion-preprint-tag, .inversion-box-meta')) continue;
    const own = type === 'argument' ? (first.querySelector(':scope > em') || {}).textContent : name.textContent;
    const code = LABELLED_BOXES.has(type)
      ? (labels && PREPRINT_LABEL.test(labels[name.textContent.trim()] || '') ? labels[name.textContent.trim()] : '')
      : bookCodeFor(codes, (own || '').trim());
    if (code) {
      const tag = document.createElement('span');
      tag.className = 'inversion-preprint-tag';
      tag.textContent = ` · ${shownLabel(code)}`;
      name.after(tag);
    }
    // The letter between the dots. On a condition or on Change it belongs to the name, "Temporality (T)",
    // so every box reads number, name (author, 2026-12-23). On a constitutive premise it goes with the
    // kind, so the code still finds its place (author, 2026-12-20).
    const symbol = ['premise', 'condition', 'definition'].includes(type) && first.querySelector(':scope > strong:nth-of-type(2)');
    const qualifier = symbol && first.querySelector(':scope > em');
    if (qualifier && /^[TSΦC]$/u.test(symbol.textContent.trim()) && ['Constitutive Premise', 'Condition', 'Definition'].includes(qualifier.textContent.trim()) &&
        symbol.nextSibling?.nodeType === 3 && /^\s*·\s*$/u.test(symbol.nextSibling.textContent)) {
      if (type === 'premise') qualifier.prepend(symbol, symbol.nextSibling);
      else {
        symbol.nextSibling.remove();
        symbol.remove();
        name.append(` (${symbol.textContent.trim()})`);
      }
    }
    keepHeaderMeta(name);
  }
}

// The code and the type never part across lines (author, 2026-12-13): " · THM 4 · Theorem" is one
// unbreaking piece after the name, so it moves to the next line whole. A label typed into the
// header (" · T4p · ") reads in the book's style too.
function keepHeaderMeta(name) {
  const parts = [];
  for (let node = name.nextSibling; node; node = node.nextSibling) {
    if (node.nodeType === 3) {
      const typed = node.textContent.match(/^(\s*·\s*)([TLC]\d+(?:\.\d+)?p)(\s*·\s*)$/u);
      if (typed) node.textContent = `${typed[1]}${shownLabel(typed[2])}${typed[3]}`;
      else if (!/^[\s·]*$/u.test(node.textContent)) return;
      parts.push(node);
      continue;
    }
    if (node.nodeType !== 1) return;
    if (node.classList.contains('inversion-preprint-tag')) { parts.push(node); continue; }
    if (node.tagName === 'EM') { parts.push(node); break; }
    return;
  }
  if (!parts.length || parts[parts.length - 1].tagName !== 'EM') return;
  const meta = document.createElement('span');
  meta.className = 'inversion-box-meta';
  name.after(meta);
  for (const part of parts) meta.appendChild(part);
}

// Numbered book folders only. Reference notes, notebooks and other vault files
// have their own layouts.
const FRAME_CODES = { theorem: 'THM', lemma: 'LEM', corollary: 'COR', argument: 'ARG', definition: 'DEF', condition: 'CON',
  premise: 'PRE', proposition: 'PRO', principle: 'PRI', identification: 'IDN',
  right: 'RGT', dissolution: 'DSL', disjunction: 'DSJ', diagnostic: 'DGN' };
function layoutBookBoxes(el, path) {
  if (!isBookFile(path) || REFERENCE.test(path)) return;
  for (const box of el.matches('.callout') ? [el] : el.querySelectorAll('.callout')) {
    if (box.closest('.hover-popover, .inversion-book-result') || !Object.hasOwn(FRAME_CODES, box.dataset.callout)) continue;
    layoutResultBox(box, false);
  }
}

// Book results and popovers share one frame around the header, statement and footer.
function layoutResultBox(box, floating) {
  if (box.matches('.inversion-book-result, .inversion-floating-result')) return;
  const content = box.querySelector(':scope > .callout-content');
  const head = content?.firstElementChild;
  const meta = head?.querySelector(':scope > .inversion-box-meta');
  if (!meta || !head.matches('p') || !head.nextElementSibling) return;
  let code = meta.querySelector('.inversion-preprint-tag');
  if (!code && box.dataset.callout === 'definition') return;
  if (!code && (!floating || box.dataset.callout === 'argument')) {
    code = content.ownerDocument.createElement('span');
    code.className = 'inversion-preprint-tag';
    code.textContent = FRAME_CODES[box.dataset.callout];
  }
  if (!code) return;
  const parts = [...content.children].slice(1);
  const footer = footerStart(parts);
  if (footer === 0) return;
  if (footer > 0) for (const part of parts.slice(footer)) part.classList.add('inversion-card-footer');
  code.textContent = code.textContent.replace(/^\s*·\s*/u, '');
  head.appendChild(code);
  // Argument subtitles distinguish the different proofs of the same claim.
  const subtitle = meta.querySelector('em');
  if (subtitle && box.dataset.callout === 'argument') {
    const title = head.querySelector(':scope > strong');
    title.classList.add('inversion-proof-title');
    title.appendChild(subtitle);
  } else if (subtitle && !floating && normalize(subtitle.textContent.trim()) !== box.dataset.callout) {
    head.appendChild(subtitle);
  }
  meta.hidden = true;
  box.classList.add(floating ? 'inversion-floating-result' : 'inversion-book-result');
}

// The numbered questions of Chapter 11 (author, 2026-12-22): "**Q6.** *Why …?*" opens a paragraph, and the
// passages under it answer it. The page text carries no marks of its own; the reader finds them here.
const QUESTION_LINE = /^\*\*Q(\d+)\.\*\*\s*\*(.+?)\*(?!\*)(?=\s|$)\s*/u;
// A question's passage runs to the next question, box, heading, labelled paragraph, note or rule.
const QUESTION_END = /^(?:#{1,6}\s|>|\*\*[^*]+\*\*|\[\^[^\]]+\]:|---\s*$)/u;
function questionPassages(raw) {
  const lines = String(raw || '').split(/\r?\n/u);
  const found = new Map();
  lines.forEach((line, at) => {
    const m = QUESTION_LINE.exec(line);
    if (!m || found.has(Number(m[1]))) return;
    let end = at + 1;
    while (end < lines.length && !QUESTION_END.test(lines[end])) end++;
    found.set(Number(m[1]), { number: Number(m[1]), line: at, question: m[2].replace(/\*/gu, ''),
      answer: [line.slice(m[0].length), ...lines.slice(at + 1, end)].join('\n').trim() });
  });
  return found;
}

// Each "Q6" in a run of text, with whether it belongs to the section link just before it ("§11.7.2, Q6",
// "§11.8.3, Q1–Q2") or to the page it stands on.
function questionMentions(text, afterSection) {
  return [...text.matchAll(/\bQ(\d+)\b/gu)].map(m => ({ at: m.index, text: m[0], number: Number(m[1]),
    linked: afterSection && /^(?:Q\d+|and\b|[\s,(–-])*$/u.test(text.slice(0, m.index)) }));
}

// A question gets the line down the left that arguments have. Its words stay as they are, so notes and
// marks on the passage keep their place.
function setQuestionLines(el) {
  for (const p of el.matches('p') ? [el] : el.querySelectorAll('p')) {
    const number = p.firstElementChild;
    const question = number?.nextElementSibling;
    if (p.firstChild !== number || number?.tagName !== 'STRONG' || question?.tagName !== 'EM' || !/^Q\d+\.$/u.test(number.textContent)) continue;
    const between = number.nextSibling;
    if (between !== question && (between.nodeType !== 3 || between.textContent.trim())) continue;
    const box = p.ownerDocument.createElement('span');
    box.className = 'inversion-question';
    number.before(box);
    while (box.lastChild !== question) box.appendChild(box.nextSibling);
    p.classList.add('has-question');
  }
}

// A box statement that closes on a sentence made only of a formula ("… no third verdict. ∀P: ◇P ∨ ¬◇P.")
// shows that formula as its own centred line, without the full stop (author, 2026-12-13). A formula
// inside a sentence (after a colon, say) stays where it is; a paragraph that is only a formula is centred.
const LOGIC_SIGN = /[□◇¬∀∃→∧∨↔⊥⊤⊢⊨∴]/u;
const isFormulaText = text => {
  const t = text.trim().replace(/\.$/u, '').trim();
  return Boolean(t) && LOGIC_SIGN.test(t) && (t.match(/\p{L}+/gu) || []).every(run => run.length <= 3);
};
function setFormulaLines(el) {
  const callouts = [...(el.matches && el.matches('.callout') ? [el] : []), ...el.querySelectorAll('.callout')];
  if (el.matches?.('.inversion-float-content')) callouts.push(el);
  for (const callout of callouts) {
    // A notation key has its own markers. Align the glosses while retaining emphasis and links.
    for (const list of callout.querySelectorAll('ul:not(.inversion-notation)')) {
      const rows = [...list.children].map(li => {
        const host = li.querySelector(':scope > p') || li;
        const text = [...host.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
        const match = text?.textContent.match(/^\s*([¬◇□]+P)\s*·\s*/u);
        return match && { li, text, match };
      });
      if (rows.length !== 4 || rows.some(row => !row)) continue;
      list.classList.add('inversion-notation');
      for (const { li, text, match } of rows) {
        text.deleteData(0, match[0].length);
        const symbol = li.ownerDocument.createElement('span');
        symbol.className = 'inversion-notation-symbol';
        symbol.textContent = match[1];
        li.prepend(symbol);
      }
    }
    const selector = callout === el && el.matches?.('.inversion-float-content') ? 'p' : ':scope > .callout-content > p';
    for (const p of callout.querySelectorAll(selector)) {
      if (p.querySelector('.inversion-box-formula') || p.classList.contains('is-formula-line')) continue;
      const text = p.textContent || '';
      const maths = p.querySelectorAll(':scope > .math');
      const onlyMath = maths.length && [...p.childNodes].every(n => (n.nodeType === 1 && n.classList.contains('math')) || (n.nodeType === 3 && /^[\s.]*$/u.test(n.textContent)));
      if (onlyMath || (!maths.length && isFormulaText(text) && !/[.!?]\s/u.test(text.trim().replace(/\.$/u, '')))) { p.addClass('is-formula-line'); continue; }
      const last = p.lastChild;
      // Unicode formula at the end of the last text: split it off at the last sentence end.
      if (last && last.nodeType === 3 && !/^\s*\.?\s*$/u.test(last.textContent)) {
        const at = [...last.textContent.matchAll(/[.!?]\s+/gu)].map(m => m.index + m[0].length).filter(i => i < last.textContent.trimEnd().length).pop();
        if (at === undefined) continue;
        const tail = last.textContent.slice(at);
        if (!isFormulaText(tail)) continue;
        last.textContent = last.textContent.slice(0, at).trimEnd();
        p.createSpan({ cls: 'inversion-box-formula', text: tail.trim().replace(/\.$/u, '') });
        continue;
      }
      // A $…$ formula closing the paragraph after a sentence end.
      let math = last, stop = null;
      if (math && math.nodeType === 3 && /^\s*\.\s*$/u.test(math.textContent)) { stop = math; math = math.previousSibling; }
      if (!math || math.nodeType !== 1 || !math.classList.contains('math')) continue;
      const before = math.previousSibling;
      if (!before || before.nodeType !== 3 || !/[.!?]\s+$/u.test(before.textContent)) continue;
      before.textContent = before.textContent.trimEnd();
      if (stop) stop.remove();
      const line = p.createSpan({ cls: 'inversion-box-formula' });
      line.appendChild(math);
    }
  }
}

// The Results page lists each box as **[[Name]]** · *Kind*; one without a preprint label shows its book code.
// A result may have several arguments. Keep the Results filter limited to results.
function supportingArguments(source, files) {
  const result = /^Reference\/(?:Results|Definitions)\/(.+)\.md$/u.exec(source);
  if (!result) return [];
  const name = result[1] === 'Nature is necessary' ? 'The Necessity of Nature' : result[1];
  const prefix = 'Reference/Arguments/' + name + ' · ';
  return files.filter(f => f.path.startsWith(prefix) && f.path.endsWith('.md'))
    .map(f => ({ path: f.path, title: f.path.slice(prefix.length, -3) }))
    .sort((a, b) => a.title.localeCompare(b.title, 'en'));
}

function showProofLinks(el, source, reader) {
  if (!/^Reference\/(?:Results|Definitions)\//u.test(source)) return;
  const body = el.querySelector('.callout-content');
  if (!body || body.querySelector('.inversion-proof-links')) return;
  const folder = reader.app.vault.getAbstractFileByPath('Reference/Arguments');
  const proofs = supportingArguments(source, folder?.children || []);
  if (!proofs.length) return;
  const row = body.createEl('p', { cls: 'inversion-proof-links' });
  row.createEl('strong', { text: proofs.length === 1 ? 'Argument' : 'Arguments' });
  for (const proof of proofs) {
    row.append(' · ');
    const href = proof.path.slice(0, -3);
    const link = row.createEl('a', { cls: 'internal-link', text: proof.title, attr: { href, 'data-href': href } });
    link.addEventListener('click', event => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      event.stopPropagation();
      void reader.openPage(proof.path);
    });
  }
}

function labelResultRows(el, codes) {
  for (const row of el.querySelectorAll('p')) {
    const name = row.firstElementChild;
    if (!name || name.tagName !== 'STRONG' || row.querySelector('.inversion-preprint-tag')) continue;
    const after = name.nextSibling && name.nextSibling.nodeType === 3 ? name.nextSibling.textContent : '';
    const typed = after.match(/^(\s*·\s*)([TLC]\d+(?:\.\d+)?p)(\s*·\s*)$/u);
    if (typed) { name.nextSibling.textContent = `${typed[1]}${shownLabel(typed[2])}${typed[3]}`; continue; }
    if (!/^\s*·\s*$/u.test(after) || !name.nextElementSibling || name.nextElementSibling.tagName !== 'EM') continue;
    const code = bookCodeFor(codes, name.textContent.trim());
    if (!code) continue;
    const tag = document.createElement('span');
    tag.className = 'inversion-preprint-tag';
    tag.textContent = ` · ${code}`;
    name.after(tag);
  }
}

// A book code typed alone (Prem 4, prem4, PROP 12) finds its box.
const asBookCode = query => {
  const m = String(query || '').trim().match(/^([a-z]+)\s*(\d+)$/iu);
  return m ? `${m[1].toLowerCase()}${m[2]}` : '';
};

// A preprint label typed alone finds its result, in either form: THM 4, thm4 or T4p (LEM, COR alike).
const asPreprintLabel = query => {
  const q = String(query || '').trim();
  const m = q.match(/^([tlc])(\d+(?:\.\d+)?)p$/iu);
  const n = !m && q.match(/^(thm|lem|cor)\s*(\d+(?:\.\d+)?)$/iu);
  const code = m ? m[1].toUpperCase() + m[2] + 'p' : n ? n[1].charAt(0).toUpperCase() + n[2] + 'p' : '';
  return PREPRINT_LABEL.test(code) ? code : '';
};

function searchBook(blocks, query) {
  const code = asPreprintLabel(query);
  if (code) {
    const best = blocks.filter(block => block.preprintLabel === code);
    if (best.length) return { best, notes: [], sections: [], mentions: [] };
  }
  const bookCode = asBookCode(query);
  if (bookCode) {
    const best = blocks.filter(block => block.bookCode && block.bookCode.replace(/\s+/gu, '').toLowerCase() === bookCode);
    if (best.length) return { best, notes: [], sections: [], mentions: [] };
  }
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
  if (/^(symbols?|notation|symbol list)$/u.test(phrase)) {
    const all = blocks.filter(block => block.kind === 'symbol');
    if (all.length) return { best: all, typeList: 'Symbols', notes: [], sections: [], mentions: [] };
  }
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
    if (!(block.kind === 'passage' || block.kind === 'footnote' || (block.kind === 'glossary' && !inKey(block)))) continue;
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
  // Cutting only a few words saves nothing and costs a click: show the whole entry (author, 2026-12-05).
  if (start + (text.length - end) < 80) return text;
  return `${start ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;
}

// "Depends on" and "Dependency routes" lines name earlier results by link: [[Name]] or
// [[Name|shown]]. Section links ([[2.4 …#…|§2.4]]) are filtered out when the graph is built,
// since only names of named-result pages become edges.
function dependencyLinks(raw) {
  const targets = [];
  for (const line of raw.split(/\r?\n/u)) {
    if (!/\*\*(?:Depends on|Dependency routes):\*\*/u.test(line)) continue;
    for (const m of line.matchAll(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/gu)) targets.push(m[1].trim().split('/').at(-1));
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
  // Supports lists in book order, by the section each result is stated in (author, 2026-12-18).
  for (const node of graph.values()) node.supports.sort(bookOrder);
  graph.lookup = name => graph.get(key(name));
  return graph;
}
function bookOrder(a, b) {
  const at = n => (n.block.cardSection || '').match(/\d+/gu)?.map(Number) || [Infinity];
  const x = at(a), y = at(b);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (x[i] ?? -1) - (y[i] ?? -1);
    if (d) return d;
  }
  const num = n => Number((n.block.bookCode || n.block.preprintLabel || '').match(/\d+/u)?.[0] || 0);
  return num(a) - num(b);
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
  if (hit.kind === 'footnote') return 'Footnote';
  if (hit.kind === 'question') return hit.section;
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

function contentsPartLabel(label) {
  return label.replace(/^Part\s+(I|II|III|IV|[1-4])\s*·\s*/u,
    (_, number) => `${({ I: 1, II: 2, III: 3, IV: 4 })[number] || number}. `);
}

// Reads the export's contents page (markdown links) and the manuscript's own (wiki-links, with
// each chapter on a heading line), so the writing vault gets the same panel (author, 2026-12-05).
// resolve(linkpath) turns a wiki-link target into a vault path; without it wiki-links are skipped.
function parseContents(raw, resolve) {
  const parts = [];
  let part = null;
  let stack = [];
  let shift = 0;
  const wiki = (target, label) => {
    const hash = target.indexOf('#');
    const name = (hash < 0 ? target : target.slice(0, hash)).trim();
    const path = resolve ? resolve(name) : '';
    return path ? { label: label || name, path, heading: hash < 0 ? '' : target.slice(hash + 1) } : null;
  };
  const body = raw.replace(/^﻿?---\r?\n[\s\S]*?\r?\n---\r?\n/u, '');
  for (const line of body.split(/\r?\n/u)) {
    // A heading that is itself a wiki-link is a chapter: an item, with the list under it as its children.
    const chapter = line.match(/^#{1,6}\s+\[\[([^\]|]+)(?:\|([^\]]+))?\]\]\s*(?:·\s*(.*))?$/u);
    if (chapter) {
      const link = wiki(chapter[1], chapter[2]);
      if (!link) continue;
      if (!part) { part = { title: '', items: [] }; parts.push(part); }
      const node = { label: appendixLabel(plain(link.label)), path: link.path, heading: link.heading, note: chapter[3] ? plain(chapter[3]) : '', children: [] };
      part.items.push(node);
      stack = [{ indent: -1, node }];
      shift = 1;
      continue;
    }
    const head = line.match(/^#{1,6}\s+(.+?)\s*$/u);
    if (head) { part = { title: plain(head[1]), items: [] }; parts.push(part); stack = []; shift = 0; continue; }
    let item = line.match(/^(\s*)[-*]\s+\[(.+?)\]\(([^)]+)\)\s*(?:·\s*(.*))?$/u);
    let link;
    if (item) link = { label: item[2], ...splitLink(item[3]) };
    else {
      const w = line.match(/^(\s*)[-*]\s+(?:\*\*)?\[\[([^\]|]+)(?:\|([^\]]+))?\]\](?:\*\*)?\s*(?:·\s*(.*))?$/u);
      if (!w) continue;
      link = wiki(w[2], w[3]);
      if (!link) continue;
      item = [w[0], w[1], '', '', w[4]];
    }
    if (!part) { part = { title: '', items: [] }; parts.push(part); }
    const indent = item[1].replace(/\t/gu, '    ').length + shift;
    const node = { label: appendixLabel(plain(link.label)), path: link.path, heading: link.heading, note: item[4] ? plain(item[4]) : '', children: [] };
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
    this.renderGen = 0;
  }

  getViewType() { return CONTENTS_VIEW; }
  getDisplayText() { return 'Contents'; }
  getIcon() { return 'list'; }

  async onOpen() {
    this.contentEl.empty();
    this.contentEl.addClass('inversion-book-sidebar', 'inversion-book-contents-pane');
    // The band holds the tabs that switch the list and no title (author, 2026-12-20): the book's name
    // starts the trail over the page.
    const band = this.contentEl.createDiv({ cls: 'inversion-book-band inversion-book-titleband inversion-toc-controls' });
    const tabs = band.createDiv({ cls: 'inversion-panel-kinds inversion-toc-tabs', attr: { role: 'tablist', 'aria-label': 'Contents panel' } });
    // Three tabs (author, 2026-12-20; order 2026-12-22): the house for Home and the guides, the closed
    // book, then the notebook with its plus for a new note. The panel shows the tab holding the open
    // page. The arrows that fold the book's list sit in the list (author, 2026-12-23).
    this.tabButtons = [['home', 'Home', 'house'], ['book', 'Book', 'book'], ['notes', 'Notes', HOME_ICONS.Notebook]].map(([tab, name, icon]) => {
      // The notebook sits in its own box with its plus, lit as one piece (author, 2026-12-20).
      const host = tab === 'notes' ? (this.notesPair = tabs.createDiv({ cls: 'inversion-toc-bookpair is-notes' })) : tabs;
      const button = host.createEl('button', { cls: 'inversion-panel-kind inversion-toc-tab', attr: { type: 'button', role: 'tab', 'data-tab': tab, 'aria-label': name } });
      setIcon(button, icon);
      // The house and the book switch the list and never the page (author, 2026-12-23); the notebook
      // also opens the Notebook.
      button.addEventListener('click', () => this.go(tab));
      return [tab, button];
    });
    // With the notebook open, its box holds a plus that starts a new note (author, 2026-12-20).
    this.addNote = this.notesPair.createEl('button', { cls: 'inversion-panel-kind inversion-toc-foldall inversion-toc-addnote', attr: { type: 'button', 'aria-label': 'New note' } });
    setIcon(this.addNote, 'plus');
    this.addNote.addEventListener('click', () => { this.showTab('notes', true); void this.reader.newNote(); });
    this.tree = this.contentEl.createDiv({ cls: 'inversion-book-search-body inversion-book-tree' });
    // The book's home, contact and support, always at the foot of the panel.
    const links = this.contentEl.createDiv({ cls: 'inversion-book-links' });
    LINKS.forEach(([label, url], i) => {
      if (i) links.createSpan({ cls: 'inversion-book-links-sep', text: '·' });
      if (!url) {
        const open = links.createEl('a', { text: label, href: '#' });
        open.addEventListener('click', event => { event.preventDefault(); void this.reader.openReports(); });
        return;
      }
      links.createEl('a', { text: label, href: url, cls: 'external-link', attr: { target: '_blank', rel: 'noopener' } });
    });
    // The version, last in the row after Support (author, 2026-12-15): a click lists the book and plugin numbers.
    links.createSpan({ cls: 'inversion-book-links-sep', text: '·' });
    const version = links.createEl('button', { cls: 'inversion-book-version-button', attr: { type: 'button', 'aria-label': 'Version' } });
    version.addEventListener('click', event => this.reader.versionMenu(event));
    this.reader.markHome();
    this.registerEvent(this.app.workspace.on('file-open', file => {
      this.mark(file && file.path);
      if (file && this.reader.where && this.reader.where.has(file.path) && file.path !== this.herePath) {
        this.herePath = file.path;
        window.clearTimeout(this.notesTimer);
        this.notesTimer = window.setTimeout(() => this.renderNotes(), 200);
      }
    }));
    const refreshDrafts = file => {
      if (this.reader.authorWriting && file && /^(15\. Back Matter\/Drafts|Site)\//u.test(file.path)) {
        void this.render().catch(error => console.error(TITLE, error));
      }
    };
    // The Notes tab keeps up with the notes: made, renamed, deleted or written in.
    const refreshNotes = (file, oldPath) => {
      if (!(file && isNotePath(file.path)) && !(oldPath && isNotePath(oldPath))) return;
      window.clearTimeout(this.notesTimer);
      this.notesTimer = window.setTimeout(() => this.renderNotes(), 400);
    };
    for (const name of ['create', 'delete', 'rename', 'modify']) this.registerEvent(this.app.vault.on(name, refreshNotes));
    this.registerEvent(this.app.vault.on('create', refreshDrafts));
    this.registerEvent(this.app.vault.on('delete', refreshDrafts));
    this.registerEvent(this.app.vault.on('rename', (file, oldPath) => {
      if (this.reader.authorWriting && (/^15\. Back Matter\/Drafts\//u.test(file.path) || /^15\. Back Matter\/Drafts\//u.test(oldPath))) {
        void this.render().catch(error => console.error(TITLE, error));
      }
    }));
    this.app.workspace.onLayoutReady(() => void this.render().catch(error => console.error(TITLE, error)));
  }

  async render() {
    const gen = ++this.renderGen;
    const file = this.app.vault.getAbstractFileByPath(CONTENTS);
    if (!(file instanceof TFile)) {
      this.tree.empty();
      this.rows.clear();
      this.tree.createDiv({ cls: 'inversion-book-status', text: 'The Contents page is missing.' });
      return;
    }
    const raw = await this.app.vault.cachedRead(file);
    if (gen !== this.renderGen) return;
    this.tree.empty();
    this.rows.clear();
    this.homePane = this.tree.createDiv({ cls: 'inversion-toc-pane is-home' });
    this.bookPane = this.tree.createDiv({ cls: 'inversion-toc-pane is-book' });
    this.notesPane = this.tree.createDiv({ cls: 'inversion-toc-pane is-home is-notes' });
    this.renderNotes();
    this.pane = this.homePane;
    // Contents keeps navigation. Reading controls sit beside the margin buttons.
    const resources = resourceNotes(this.app.vault, this.reader.authorWriting);
    const resourcePaths = new Set(resources.map(item => item.path));
    {
      // The top of the contents is text, the same as the website's (author, 2026-12-19): Home, How to Read,
      // Summary, The S5 Pipeline, then Notebook. No Resources button.
      const home = this.app.vault.getAbstractFileByPath(homePage(this.app.vault));
      this.reader.markHome();
      const start = startNotes(this.app.vault, this.reader.authorWriting);
      this.homePath = home instanceof TFile ? home.path : '';
      // The Home tab as the website sets it (author, 2026-12-20): Start here, Connect, Resources, each a
      // gold italic heading over buttons with icons; How to Read is listed as Reading Aid.
      this.homePane.addClass('is-buttons');
      for (const item of start) {
        item.icon = HOME_ICONS[item.label] || 'file';
        if (item.label === 'How to Read') item.label = 'Reading Aid';
      }
      this.pane.createDiv({ cls: 'inversion-toc-part', text: 'Start here' });
      const list = this.pane.createDiv({ cls: 'inversion-toc-list inversion-toc-start' });
      if (this.homePath) this.addItem(list, { label: 'Home', icon: 'house', path: this.homePath, heading: '', children: [] }, 0, null);
      this.homeEntry = this.rows.get(this.homePath) || null;
      for (const item of start) { if (item.path) resourcePaths.add(item.path); this.addItem(list, item, 0, null); }
      this.reader.markHome();
      const connect = this.partList('Connect');
      this.addItem(connect, { label: 'Contact', icon: 'mail', path: '', heading: '', children: [], run: () => new ContactModal(this.app).open() }, 0, null);
      this.addItem(connect, { label: 'Support the work', icon: 'coffee', path: '', heading: '', children: [], run: () => window.open('https://ko-fi.com/N8P320XLMD', '_blank') }, 0, null);
      // The other guides (Arguments by Conclusion, Boxes, Rights) under Resources on the Home tab.
      const more = resources.filter(item => !start.some(s => s.path === item.path));
      if (more.length) {
        const res = this.partList('Resources');
        for (const item of more) { item.icon = HOME_ICONS[item.label] || 'file'; this.addItem(res, item, 0, null); }
      }
      // Text and Theme under Resources, out of the band (author, 2026-12-23).
      const looks = this.partList('Appearance');
      this.addItem(looks, { label: 'Text', icon: 'type', path: '', heading: '', children: [],
        run: row => this.reader.toggleReadingMenu(row, 'Text', (pop, option) => this.reader.fillTextMenu(pop, option)) }, 0, null);
      this.addItem(looks, { label: 'Theme', icon: 'palette', path: '', heading: '', children: [],
        run: row => this.reader.toggleReadingMenu(row, 'Theme', (pop, option) => this.reader.fillThemeMenu(pop, option)) }, 0, null);
    }
    // The cycle is reached from the side ribbon and from the end of §4.6, not the contents (author, 2026-12-12).
    // An update shows only as the dot on Home (author, 2026-12-15: one sign, not two).
    const parts = parseContents(raw, this.reader.resolveWikiTarget);
    {
      const notes = { label: 'Footnotes', path: NOTES_PAGE, heading: '', children: [] };
      const back = parts.find(part => part.items.some(item => item.path === BIBLIOGRAPHY))
        || parts.find(part => /back matter/iu.test(part.title || ''));
      if (back) {
        // The editions' order (author, 2026-12-13): Symbols, Glossary, Results, Arguments, Notes, Bibliography,
        // Index, then From the Author. Each page's own order value places it; Notes sits after Arguments.
        back.items.push(notes);
        if (!back.items.some(item => item.path === RESULTS) && this.app.vault.getAbstractFileByPath(RESULTS) instanceof TFile) {
          back.items.push({ label: 'Results', path: RESULTS, heading: '', note: '', children: [] });
        }
        if (!back.items.some(item => item.path === ARGUMENTS) && this.app.vault.getAbstractFileByPath(ARGUMENTS) instanceof TFile) {
          back.items.push({ label: 'Arguments', path: ARGUMENTS, heading: '', note: '', children: [] });
        }
        if (!back.items.some(item => item.path === BIBLIOGRAPHY) && this.app.vault.getAbstractFileByPath(BIBLIOGRAPHY) instanceof TFile) {
          back.items.push({ label: 'Bibliography', path: BIBLIOGRAPHY, heading: '', note: '', children: [] });
        }
        const rank = item => {
          if (item.path === NOTES_PAGE) return 2750;
          const file = item.path && this.app.vault.getAbstractFileByPath(item.path);
          const order = file instanceof TFile && this.app.metadataCache.getFileCache(file)?.frontmatter?.order;
          if (Number.isFinite(Number(order)) && order !== '' && order != null) return Number(order);
          if (item.path === BIBLIOGRAPHY) return 4000;
          return 9000;
        };
        back.items = back.items.map((item, i) => [item, i]).sort((x, y) => (rank(x[0]) - rank(y[0])) || (x[1] - y[1])).map(([item]) => item);
      }
    }
    this.pane = this.bookPane;
    for (const part of parts) {
      const items = part.items.filter(item => !resourcePaths.has(item.path) || item.heading);
      if (!items.length) continue;
      const list = this.partList(part.title ? contentsPartLabel(part.title) : '');
      for (const item of items) this.addItem(list, item, 0, null);
    }
    // One button folds the whole list or opens it all, at the end of the list's first heading (author,
    // 2026-12-23). Its arrows show what a click will do.
    const first = this.bookPane.querySelector(':scope > .inversion-toc-part');
    if (first) first.addClass('has-foldall');
    this.foldAll = (first || this.bookPane).createEl('button', { cls: 'inversion-toc-foldall', attr: { type: 'button' } });
    if (!first) this.bookPane.prepend(this.foldAll);
    this.foldAll.addEventListener('click', event => { event.stopPropagation(); this.toggleFoldAll(); });
    this.continueKey = '';
    this.pane = this.homePane;
    // Writing vault only (author, 2026-12-08): show 15. Back Matter/Drafts/ (.md and .canvas)
    // beneath Back Matter in Obsidian so drafts and canvases open in one click, never in exports.
    if (this.reader.authorWriting && typeof this.app.vault.getFiles === 'function') {
      const drafts = this.app.vault.getFiles()
        .filter(f => /^15\. Back Matter\/Drafts\/.+\.(md|canvas)$/u.test(f.path))
        .sort((a, b) => a.name.localeCompare(b.name));
      if (drafts.length) {
        const list = this.partList('Drafts');
        for (const draft of drafts) {
          this.addItem(list, { label: draft.basename, path: draft.path, heading: '', children: [] }, 0, null);
        }
      }
    }
    // Writing vault only (author, 2026-12-14): the website's own pages (Home and Site/), one click to
    // open and edit, named as the website names them.
    if (this.reader.authorWriting && typeof this.app.vault.getFiles === 'function') {
      const named = file => {
        const front = (this.app.metadataCache.getFileCache(file) || {}).frontmatter || {};
        return String(front.title || file.basename);
      };
      const pages = this.app.vault.getFiles()
        .filter(f => /^Site\/[^/]+\.md$/u.test(f.path))
        .sort((a, b) => named(a).localeCompare(named(b)));
      const home = this.app.vault.getAbstractFileByPath(homePage(this.app.vault));
      if (home instanceof TFile) pages.unshift(home);
      if (pages.length) {
        const list = this.partList('Website');
        for (const page of pages) this.addItem(list, { label: named(page), path: page.path, heading: '', children: [] }, 0, null);
      }
    }
    let saved = null;
    try { saved = window.localStorage.getItem('inversion-toc-tab'); } catch (err) { saved = null; }
    this.showTab(['home', 'notes'].includes(saved) ? saved : 'book', false);
    const active = this.app.workspace.getActiveFile();
    this.mark(active && active.path);
  }

  // The Notes tab (author, 2026-12-20): a new note and the whole Notebook, then the reader's notes,
  // newest first. A note opens in the window on the right, beside the book.
  renderNotes() {
    const pane = this.notesPane;
    if (!pane) return;
    for (const [key, entry] of [...this.rows]) if (pane.contains(entry.row)) this.rows.delete(key);
    const hidden = pane.hasClass('is-hidden');
    pane.empty();
    pane.toggleClass('is-hidden', hidden);
    // Where the reader is (author, 2026-12-20): the page last read heads the list, with its notes and
    // highlights in page order; a click goes to the place on the page. The Notebook holds all of them.
    if (!this.herePath) {
      // Before any page opens, the place last read.
      try { this.herePath = (JSON.parse(window.localStorage.getItem('inversion-book-place') || 'null') || {}).path || null; } catch (err) { this.herePath = null; }
    }
    const here = this.herePath && this.reader.where && this.reader.where.get(this.herePath);
    // Where the reader is (author, 2026-12-20): the page last read, one click back to it, and its notes
    // and highlights in page order, each going to its place on the page.
    if (here) {
      const trail = here.trail || [];
      const title = (trail[trail.length - 1] || {}).label || this.herePath.split('/').pop().replace(/\.md$/u, '');
      pane.createDiv({ cls: 'inversion-toc-part', text: 'Where you are' });
      const list = pane.createDiv({ cls: 'inversion-toc-list inversion-toc-here' });
      const page = this.herePath;
      this.addItem(list, { label: title, icon: 'bookmark', path: '', heading: '', children: [], run: () => void this.reader.openPage(page, 0, '') }, 0, null);
      const onPage = [...(this.reader.notes ? this.reader.notes.values() : [])].filter(note => note.page === page).sort((a, b) => a.line - b.line);
      for (const note of onPage) {
        const label = String(note.text || note.mark || note.quote || '').split(/\r?\n/u).find(line => line.trim()) || 'Note';
        this.addItem(list, { label: label.trim(), icon: note.highlight ? 'highlighter' : 'sticky-note', path: '', heading: '', children: [],
          run: () => void this.reader.openPage(note.page, note.line) }, 0, null);
      }
    }
    // Recent notes and recent highlights apart (author, 2026-12-20): the reader's own writing in one,
    // the words marked in the book in the other. The Notebook holds them all.
    const files = this.app.vault.getFiles().filter(file => isNotePath(file.path)).sort((a, b) => b.stat.mtime - a.stat.mtime);
    const isHighlight = file => { const note = this.reader.notes && this.reader.notes.get(file.path); return Boolean(note && note.highlight); };
    const groups = [['Recent notes', files.filter(file => !isHighlight(file)).slice(0, 8), 'sticky-note'],
      ['Recent highlights', files.filter(isHighlight).slice(0, 8), 'highlighter']];
    if (!files.length) pane.createDiv({ cls: 'inversion-book-status', text: 'No notes yet.' });
    for (const [name, group, icon] of groups) {
      if (!group.length) continue;
      pane.createDiv({ cls: 'inversion-toc-part', text: name });
      const list = pane.createDiv({ cls: 'inversion-toc-list inversion-toc-recent' });
      for (const file of group) {
        this.addItem(list, { label: file.basename.replace(STAMPED_NOTE, ''), icon, path: file.path, heading: '', children: [], run: () => void this.reader.openNoteFile(file.path) }, 0, null);
      }
    }
    const active = this.app.workspace.getActiveFile();
    if (active && isNotePath(active.path)) this.mark(active.path);
  }

  go(tab) {
    this.showTab(tab, true);
    // The notebook opens the Notebook itself, in the main window; the panel lists the notes. The house
    // and the book leave the page where it is (author, 2026-12-23).
    if (tab === 'notes') void this.reader.openNotebook();
  }

  // With no page of the book open, the book's list starts with the way back to the place last read
  // (author, 2026-12-23). The fold arrows keep the pane's top right corner, on whichever heading is first.
  drawContinue() {
    if (!this.bookPane) return;
    const inBook = path => { const entry = path && this.rows.get(path); return Boolean(entry && this.bookPane.contains(entry.row)); };
    let open = false;
    this.app.workspace.iterateRootLeaves(leaf => {
      if (leaf.view.file && inBook(leaf.view.file.path) && leaf.view.containerEl.offsetParent) open = true;
    });
    let place = null;
    if (!open) { try { place = JSON.parse(window.localStorage.getItem('inversion-book-place') || 'null'); } catch (err) { place = null; } }
    const entry = place && inBook(place.path) ? (place.heading && this.rows.get(`${place.path}#${place.heading}`)) || this.rows.get(place.path) : null;
    const firstRow = this.bookPane.querySelector('.inversion-toc-list:not(.inversion-toc-continue) .inversion-toc-row');
    const key = entry && entry.row !== firstRow ? `${place.path}#${place.heading || ''}` : '';
    if (key === (this.continueKey || '')) return;
    this.continueKey = key;
    this.bookPane.querySelectorAll('.inversion-toc-continue').forEach(el => el.remove());
    if (key) {
      const list = createDiv({ cls: 'inversion-toc-list inversion-toc-continue' });
      this.addItem(list, { label: entry.label, path: '', heading: '', children: [], run: () => void this.reader.openPage(place.path, 0, place.heading || '') }, 0, null);
      this.bookPane.prepend(createDiv({ cls: 'inversion-toc-part inversion-toc-continue', text: 'Continue reading' }), list);
      this.tree.scrollTop = 0;
    }
    const first = this.bookPane.querySelector(':scope > .inversion-toc-part');
    if (first && this.foldAll) {
      this.bookPane.querySelectorAll('.has-foldall').forEach(el => el.removeClass('has-foldall'));
      first.addClass('has-foldall');
      first.append(this.foldAll);
    }
  }

  showTab(tab, save) {
    if (!this.homePane) return;
    this.tab = tab;
    // The plus stays in place on every tab, so nothing flips on and off; only the open tab's box is lit
    // (author, 2026-12-20).
    if (this.foldAll) this.foldIcon();
    if (tab === 'book') this.drawContinue();
    if (this.notesPair) this.notesPair.toggleClass('is-active', tab === 'notes');
    if (this.reader.fitDocks) window.setTimeout(this.reader.fitDocks, 0);
    this.homePane.toggleClass('is-hidden', tab !== 'home');
    this.bookPane.toggleClass('is-hidden', tab !== 'book');
    if (this.notesPane) this.notesPane.toggleClass('is-hidden', tab !== 'notes');
    for (const [name, button] of this.tabButtons || []) {
      button.toggleClass('is-active', name === tab);
      button.setAttr('aria-selected', String(name === tab));
    }
    if (save) { try { window.localStorage.setItem('inversion-toc-tab', tab); } catch (err) { /* private storage */ } }
  }

  // A part's heading and its list; every part stays open, the reference groups like the rest
  // (author, 2026-12-19).
  partList(title) {
    const pane = this.pane || this.tree;
    const head = title ? pane.createDiv({ cls: 'inversion-toc-part', text: title }) : null;
    const list = pane.createDiv({ cls: 'inversion-toc-list' });
    // Back Matter folds (author, 2026-12-20): its pages are also in the right panel, so the list
    // starts folded, opens when one of its pages is read, and keeps the reader's last choice.
    if (head && /^Back Matter$/iu.test(title)) {
      head.addClass('is-fold');
      head.setAttr('role', 'button');
      head.setAttr('tabindex', '0');
      head.setAttr('aria-label', 'Show or hide');
      setIcon(head.createSpan({ cls: 'inversion-toc-fold-icon' }), 'chevron-right');
      let saved = null;
      try { saved = window.localStorage.getItem('inversion-backmatter-open'); } catch (err) { /* private storage */ }
      const set = (on, save) => {
        list.toggleClass('is-hidden', !on);
        head.setAttr('aria-expanded', String(on));
        if (save) { try { window.localStorage.setItem('inversion-backmatter-open', on ? '1' : '0'); } catch (err) { /* private storage */ } }
      };
      set(saved === '1', false);
      head.addEventListener('click', () => set(list.hasClass('is-hidden'), true));
      head.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); set(list.hasClass('is-hidden'), true); } });
      this.foldOpen = () => set(true, false);
      this.foldList = list;
    }
    return list;
  }

  addItem(parent, item, depth, owner) {
    const wrap = parent.createDiv({ cls: `inversion-toc-item depth-${depth}${item.cls ? ' ' + item.cls : ''}` });
    const row = wrap.createDiv({ cls: 'inversion-toc-row' });
    const toggle = row.createSpan({ cls: 'inversion-toc-toggle' });
    const link = row.createEl('a', { cls: 'inversion-toc-link', text: item.label, href: '#' });
    // A row with an icon holds its name in a span of its own, so a long name ends in an ellipsis.
    if (item.icon) {
      link.empty();
      setIcon(link.createSpan({ cls: 'inversion-home-ico' }), item.icon);
      link.createSpan({ cls: 'inversion-toc-label', text: item.label });
    }
    link.addEventListener('click', event => { event.preventDefault(); if (item.run) return item.run(link); void (item.path === NOTES_PAGE ? this.reader.openNotesPage() : this.reader.openPage(item.path, 0, item.heading)); });
    const entry = { wrap, row, owner, label: item.label };
    if (item.path) this.rows.set(item.heading ? `${item.path}#${item.heading}` : item.path, entry);
    if (item.children.length) {
      // Chapters fold; the chapter you are in opens by itself.
      wrap.addClass('is-collapsed');
      setIcon(toggle, 'chevron-right');
      toggle.setAttr('role', 'button');
      toggle.setAttr('aria-label', 'Show sections');
      // A row the reader opens or closes by hand is theirs: reading on never folds it.
      toggle.addEventListener('click', () => { wrap.toggleClass('is-collapsed', !wrap.hasClass('is-collapsed')); if (this.autoOpened) this.autoOpened.delete(wrap); this.foldIcon(); });
      const children = wrap.createDiv({ cls: 'inversion-toc-children' });
      for (const child of item.children) this.addItem(children, child, depth + 1, entry);
    }
  }

  // The rows that fold: chapters and sections with sections of their own.
  foldable() {
    return this.bookPane ? [...this.bookPane.querySelectorAll('.inversion-toc-item')].filter(item => item.querySelector(':scope > .inversion-toc-children')) : [];
  }

  // The fold-all button's arrows (author, 2026-12-22): together while any part is open (a click folds
  // everything), apart once all is folded (a click opens all).
  foldIcon() {
    if (!this.foldAll || !this.bookPane) return;
    const open = this.foldable().some(item => !item.hasClass('is-collapsed'));
    setIcon(this.foldAll, open ? 'chevrons-down-up' : 'chevrons-up-down');
    this.foldAll.setAttr('aria-label', open ? 'Collapse' : 'Expand all');
  }

  // While any part is open, fold everything, the path to the page being read included, so the whole
  // book shows at a glance; with all folded, open everything (author, 2026-12-22). After a fold, the
  // next scroll opens the path to where the reader is again.
  toggleFoldAll() {
    if (!this.bookPane) return;
    const fold = this.foldable().some(item => !item.hasClass('is-collapsed'));
    this.foldable().forEach(item => item.toggleClass('is-collapsed', fold));
    this.autoOpened = new Set();
    this.reopenPending = fold;
    this.foldIcon();
  }

  // The row for the page, or for the subsection being read when there is one.
  mark(path, heading) {
    if (!this.tree) return;
    this.tree.querySelectorAll('.inversion-toc-row.is-active').forEach(el => el.removeClass('is-active'));
    if (path && path === this.homePath) { if (this.homeEntry) this.homeEntry.row.addClass('is-active'); this.showTab('home', false); return; }
    const entry = path && ((heading && this.rows.get(`${path}#${heading}`)) || this.rows.get(path));
    if (!entry) return;
    // A note lights its row but never pulls the list away from the book (author, 2026-12-20).
    if (this.notesPane && this.notesPane.contains(entry.row)) { entry.row.addClass('is-active'); return; }
    if (this.bookPane && this.bookPane.contains(entry.row)) {
      try { window.localStorage.setItem('inversion-book-place', JSON.stringify({ path, heading: heading || '' })); } catch (err) { /* private storage */ }
    }
    entry.row.addClass('is-active');
    // The path to the place opens, and what opened by itself behind the reader folds again as they read
    // on (author, 2026-12-22), so the contents never grow as the book is read. Rows opened by hand stay.
    const route = new Set();
    for (let up = entry; up; up = up.owner) route.add(up.wrap);
    const before = this.autoOpened || new Set();
    for (const wrap of before) if (!route.has(wrap)) wrap.addClass('is-collapsed');
    const opened = new Set();
    for (const wrap of route) {
      if (wrap.hasClass('is-collapsed')) { wrap.removeClass('is-collapsed'); opened.add(wrap); }
      else if (before.has(wrap)) opened.add(wrap);
    }
    this.autoOpened = opened;
    this.reopenPending = false;
    this.foldIcon();
    if (this.foldList && this.foldList.contains(entry.row) && this.foldOpen) this.foldOpen();
    // The tab holding the open page comes forward.
    if (this.homePane) this.showTab(this.homePane.contains(entry.row) ? 'home' : 'book', false);
    entry.row.scrollIntoView({ block: 'nearest' });
  }
}

// The notebook collects standalone notes and passage notes in one card grid.
const NOTEBOOK_VIEW = 'inversion-book-notebook';
// A margin note's file is named for its section and its own first words, or a highlight's first
// highlighted words: "Reality · the coin can't land" (author, 2026-12-12). Older notes were named
// with the time they were saved; those are renamed once.
const STAMPED_NOTE = / · \d{4}-\d{2}-\d{2} \d{6}( \d+)?$/u;
function noteName(note) {
  const section = note.page.split('/').pop().replace(/\.md$/u, '').replace(/^[\d.]+\s+/u, '');
  const plain = value => normalizeSpace(String(value || '')
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/gu, '$2').replace(/\[\[([^\]]+)\]\]/gu, '$1').replace(/[*_`>#=~[\]]/gu, ' '));
  const words = (plain(note.text) || plain(note.mark)).split(' ').slice(0, 5).join(' ').replace(/[\s,.;:!?…–—-]+$/u, '');
  return cleanNotebookTitle(words ? `${section} · ${words}` : section) || 'Note';
}
const cleanNotebookTitle = value => normalizeSpace(value).replace(/[\\/:*?"<>|#^[\]]/gu, '').slice(0, 80).trim();

// Highlights are the marked words, with or without a note; Notes are section notes and free notes (author, 2026-12-12).
// What the Notebook shows (author, 2026-12-15): one filter menu, remembered between visits. A card with
// writing is a note; marked words with nothing written are a highlight.
const NOTEBOOK_VIEW_DEFAULT = { highlights: true, notes: true, tags: [], order: 'newest' };
const isHighlightOnly = note => !!note.mark && !String(note.text || '').trim();
// A note's words for a Notebook square (author, 2026-12-14): links show their text, and heading
// marks, list dashes, checkboxes and emphasis marks drop away; a first line that repeats the title goes.
function notePreview(text, title = '') {
  const lines = String(text || '')
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/gu, '$2').replace(/\[\[([^\]]+)\]\]/gu, '$1')
    .split(/\r?\n/u)
    .map(line => line.replace(/^\s*#{1,6}\s+/u, '').replace(/^\s*>\s?/u, '').replace(/^\s*(?:[-*+]|\d+[.)])\s+/u, '')
      .replace(/^\[[ xX]\]\s+/u, '').replace(/\*\*|\*|`/gu, '').trim())
    .filter(Boolean);
  if (lines.length && title && lines[0] === title.trim()) lines.shift();
  return lines.join(' · ');
}

// A note's #tags, as Obsidian reads them (author, 2026-12-15): letters, digits, _ - /, not all digits.
const TAG = /(^|\s)#([\p{L}\p{N}_\-/]*[\p{L}_\-/][\p{L}\p{N}_\-/]*)/gu;
function noteTags(text) {
  const tags = new Set();
  for (const m of String(text || '').matchAll(TAG)) tags.add(m[2].toLowerCase());
  return [...tags];
}
const withoutTags = text => String(text || '').replace(TAG, '$1').replace(/[ \t]{2,}/gu, ' ');

class NotebookView extends ItemView {
  constructor(leaf, reader) {
    super(leaf);
    this.reader = reader;
    this.state = reader.notebookState || (reader.notebookState = { query: '', ...NOTEBOOK_VIEW_DEFAULT, tags: [] });
    this.serial = 0;
  }

  getViewType() { return NOTEBOOK_VIEW; }
  getDisplayText() { return 'Notebook'; }
  getIcon() { return 'notebook-pen'; }

  async onOpen() {
    this.contentEl.empty();
    this.contentEl.addClass('inversion-notebook');
    this.reader.markNotebookPane(this.leaf);
    this.reader.syncNotebookSwitches();
    const band = this.contentEl.createDiv({ cls: 'inversion-book-band inversion-notebook-band' });
    const head = band.createDiv({ cls: 'inversion-notebook-head' });
    // The Notebook's mark, left of its search: a tray with the notebook icon, lifted because this is the
    // Notebook. On an open note the same tray, in the same place, is the way back (author, 2026-12-12).
    const mark = head.createDiv({ cls: 'inversion-band-tray inversion-notebook-mark' })
      .createEl('button', { cls: 'inversion-notebook-home is-active', attr: { type: 'button', 'aria-label': 'Notebook' } });
    setIcon(mark, 'notebook-pen');
    mark.addEventListener('click', () => { this.list?.parentElement?.scrollTo({ top: 0, behavior: 'smooth' }); });
    const add = head.createEl('button', { cls: 'inversion-notebook-new', attr: { type: 'button', 'aria-label': 'New note' } });
    setIcon(add, 'square-plus');
    if (!add.querySelector('svg')) setIcon(add, 'plus-square'); // the older name for the same icon
    add.addEventListener('click', async () => {
      try { await this.reader.openNoteFile(await this.reader.saveOwnNote('Untitled', '')); }
      catch (error) { new Notice('The note could not be made.'); console.error(TITLE, error); }
    });
    const bar = band.createDiv({ cls: 'inversion-notebook-bar' });
    const box = bar.createDiv({ cls: 'inversion-book-querybox' });
    this.input = box.createEl('input', { cls: 'inversion-book-query', type: 'search', attr: { placeholder: 'Search', 'aria-label': 'Search' } });
    this.input.value = this.state.query;
    this.count = box.createSpan({ cls: 'inversion-book-querycount' });
    this.input.addEventListener('input', () => { this.state.query = this.input.value; void this.paint(); });
    // Highlights and Notes stay in sight (author, 2026-12-15). A click shows only that kind and lights its
    // button; a second click brings everything back with neither lit. The menu holds Tags and Order.
    const filters = bar.createDiv({ cls: 'inversion-notebook-filters' });
    this.kindButtons = [['highlights', 'Highlights', 'highlighter'], ['notes', 'Notes', 'file-text']].map(([key, label, icon]) => {
      const button = filters.createEl('button', { cls: 'inversion-notebook-filter', attr: { type: 'button', 'aria-label': label } });
      setIcon(button, icon);
      button.addEventListener('click', () => {
        const st = this.state;
        const other = key === 'highlights' ? 'notes' : 'highlights';
        if (st[key] && !st[other]) st[other] = true;
        else { st[key] = true; st[other] = false; }
        this.saveView();
      });
      return [key, button];
    });
    this.filterButton = filters.createEl('button', { cls: 'inversion-notebook-filter', attr: { type: 'button', 'aria-label': 'Filter' } });
    setIcon(this.filterButton, 'list-filter');
    if (!this.filterButton.querySelector('svg')) setIcon(this.filterButton, 'filter');
    this.filterButton.addEventListener('click', event => this.openFilterMenu(event));
    const body = this.contentEl.createDiv({ cls: 'inversion-notebook-body' });
    this.list = body.createDiv({ cls: 'inversion-notebook-list' });
    if (!this.reader.notebookViewLoaded) {
      this.reader.notebookViewLoaded = true;
      const saved = ((await this.reader.loadData()) || {}).notebookView;
      if (saved && typeof saved === 'object') Object.assign(this.state, NOTEBOOK_VIEW_DEFAULT, saved, { tags: Array.isArray(saved.tags) ? saved.tags : [] });
    }
    await this.paint();
  }

  async onClose() { this.serial++; }

  saveView() {
    const { highlights, notes, tags, order } = this.state;
    void this.reader.saveSettings({ notebookView: { highlights, notes, tags, order } });
    void this.paint();
  }

  // Tags and Order in one menu (author, 2026-12-15); the button lights while a tag narrows the list.
  openFilterMenu(event) {
    const st = this.state;
    const menu = new Menu();
    const heading = title => menu.addItem(item => item.setTitle(title).setDisabled(true));
    if ((this.allTags || []).length) {
      heading('Tags');
      for (const tag of this.allTags) {
        menu.addItem(item => item.setTitle('#' + tag).setChecked(st.tags.includes(tag)).onClick(() => {
          st.tags = st.tags.includes(tag) ? st.tags.filter(t => t !== tag) : [...st.tags, tag];
          this.saveView();
        }));
      }
    }
    if ((this.allTags || []).length) menu.addSeparator();
    heading('Order');
    for (const [key, title] of [['newest', 'Newest first'], ['book', 'Book order']]) {
      menu.addItem(item => item.setTitle(title).setChecked(st.order === key).onClick(() => { st.order = key; this.saveView(); }));
    }
    menu.showAtMouseEvent(event);
  }

  // Own notes: files in My Notes/ that are not tied to a passage.
  async ownNotes() {
    const files = this.app.vault.getMarkdownFiles().filter(file => isNotePath(file.path) && !(this.reader.notes && this.reader.notes.has(file.path)));
    const notes = [];
    for (const file of files) {
      const raw = await this.app.vault.cachedRead(file);
      if (parseNote(file.path, raw)) continue;
      const text = raw.replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---\r?\n?/u, '').trim();
      notes.push({ file, title: file.basename, text, time: file.stat.mtime });
    }
    for (const file of this.app.vault.getFiles().filter(f => isCanvasPath(f.path))) {
      notes.push({ file, kind: 'canvas', title: file.basename, text: canvasText(await this.app.vault.cachedRead(file)), time: file.stat.mtime });
    }
    return notes;
  }

  async paint() {
    if (!this.list || this.list.querySelector('.is-editing')) return;
    const serial = ++this.serial;
    const st = this.state;
    const { query } = st;
    const words = normalizeSpace(query).toLowerCase().split(' ').filter(Boolean);
    const matches = note => words.every(word => word.startsWith('#') && word.length > 1
      ? noteTags(note.text).includes(word.slice(1))
      : `${note.title} ${note.text} ${note.quote || ''}`.toLowerCase().includes(word));
    const all = [...await this.ownNotes(), ...this.reader.noteBlocks()];
    if (serial !== this.serial) return;
    this.allTags = [...new Set(all.flatMap(note => noteTags(note.text)))].sort();
    st.tags = st.tags.filter(tag => this.allTags.includes(tag));
    if (!st.highlights && !st.notes) st.highlights = st.notes = true;
    // A button lights only while it narrows the list; neither lit means everything shows (author, 2026-12-15).
    for (const [key, button] of this.kindButtons || []) {
      const only = !!st[key] && !st[key === 'highlights' ? 'notes' : 'highlights'];
      button.toggleClass('is-active', only);
      button.setAttribute('aria-pressed', String(only));
    }
    const hiding = st.tags.length > 0;
    if (this.filterButton) {
      this.filterButton.toggleClass('is-filtered', hiding);
      this.filterButton.setAttribute('aria-label', hiding ? 'Filter · on' : 'Filter');
    }
    const notes = all
      .filter(note => (isHighlightOnly(note) ? st.highlights : st.notes))
      .filter(note => !st.tags.length || noteTags(note.text).some(tag => st.tags.includes(tag)))
      .filter(matches);
    this.list.empty();
    // No count beside the search (author, 2026-12-12): the list shows what it holds.
    if (!notes.length) {
      this.list.createDiv({
        cls: 'inversion-notebook-empty',
        text: !all.length ? 'No notes yet.'
          : !query && !st.tags.length && st.highlights && !st.notes && !all.some(isHighlightOnly)
            ? 'No highlights yet. Select words in the book to highlight them.'
            : 'Nothing matches.',
      });
      return;
    }
    const timestamp = note => note.time ?? (Date.parse(note.created) || 0);
    const where = page => (this.reader.where && this.reader.where.has(page) ? this.reader.where.get(page).index : 1e6);
    if (st.order === 'book') {
      // Book order: passage notes as they come in the book; notes of one's own after, newest first.
      notes.sort((a, b) => ((a.page ? where(a.page) : 2e6) - (b.page ? where(b.page) : 2e6))
        || ((a.line || 0) - (b.line || 0)) || (timestamp(b) - timestamp(a)));
    } else notes.sort((a, b) => timestamp(b) - timestamp(a));
    for (const note of notes) {
      const card = this.list.createEl('article', { cls: 'inversion-notebook-card' });
      if (note.page) this.passageCard(card, note);
      else this.ownCard(card, note);
      // A click anywhere on the square opens the note (author, 2026-12-14); its corner buttons keep their own jobs.
      const path = note.path || (note.file && note.file.path);
      card.addEventListener('click', event => {
        if (event.target instanceof Element && event.target.closest('.inversion-note-corner, .inversion-notebook-tag')) return;
        event.preventDefault(); event.stopPropagation();
        if (path) void this.reader.openNoteFile(path);
      }, true);
    }
  }

  // Each card: where it belongs on top, a rule, then the note (author, 2026-12-12). A click opens
  // the note itself in this pane, to write in with links; its back button returns here.
  // Every square is drawn the same way (author, 2026-12-14): where the note belongs (or its name) on
  // top, a rule, a clean preview of its words, and a click anywhere opens the note to write in.
  passageCard(card, note) {
    const live = (this.reader.notes && this.reader.notes.get(note.path)) || note;
    const open = card.createEl('button', { cls: 'inversion-notebook-open', attr: { type: 'button', 'aria-label': 'Open' } });
    const title = open.createSpan({ cls: 'inversion-notebook-card-title' });
    this.kindIcon(title, isHighlightOnly(live) ? 'highlight' : 'note');
    title.appendText(appendixLabel(note.title));
    if (live.mark) open.createSpan({ cls: 'inversion-notebook-card-text is-quote', text: `“${live.mark}”` });
    const words = notePreview(withoutTags(live.text));
    if (words) open.createSpan({ cls: 'inversion-notebook-card-text', text: words });
    this.tagChips(card, live.text);
    open.addEventListener('click', () => void this.reader.openNoteFile(note.path));
    const remove = card.createEl('button', { cls: 'inversion-note-corner', attr: { 'aria-label': 'Delete' } });
    setIcon(remove, 'trash-2');
    remove.addEventListener('click', event => { event.stopPropagation(); this.reader.deleteNote(live); });
  }

  // Top left of each card (author, 2026-12-15): a highlighter for a highlight, a page for a note.
  kindIcon(parent, kind) {
    const [name, label] = { highlight: ['highlighter', 'Highlight'], canvas: ['layout-dashboard', 'Canvas'] }[kind] || ['file-text', 'Note'];
    const icon = parent.createSpan({ cls: 'inversion-notebook-card-kind', attr: { 'aria-label': label } });
    setIcon(icon, name);
  }

  // A note's tags along the foot of its card; a click shows only the notes with that tag.
  tagChips(card, text) {
    const tags = noteTags(text);
    if (!tags.length) return;
    const row = card.createDiv({ cls: 'inversion-notebook-tags' });
    for (const tag of tags) {
      const chip = row.createEl('button', { cls: 'inversion-notebook-tag', text: '#' + tag, attr: { type: 'button' } });
      chip.addEventListener('click', event => {
        event.preventDefault(); event.stopPropagation();
        this.state.tags = [tag];
        this.saveView();
      });
    }
  }

  ownCard(card, note) {
    const open = card.createEl('button', {
      cls: 'inversion-notebook-open', attr: { type: 'button', 'aria-label': 'Open' },
    });
    const title = open.createSpan({ cls: 'inversion-notebook-card-title' });
    this.kindIcon(title, note.kind || 'note');
    title.appendText(note.title);
    const snippet = notePreview(withoutTags(note.text), note.title);
    if (snippet) open.createSpan({ cls: 'inversion-notebook-card-text', text: snippet });
    this.tagChips(card, note.text);
    open.addEventListener('click', () => void this.reader.openNoteFile(note.path || (note.file && note.file.path)));
    const remove = card.createEl('button', { cls: 'inversion-note-corner', attr: { 'aria-label': 'Delete' } });
    setIcon(remove, 'trash-2');
    remove.addEventListener('click', async () => {
      try { await this.app.fileManager.trashFile(note.file); }
      catch (error) { new Notice('The note could not be deleted.'); console.error(TITLE, error); }
    });
  }
}

// The cycle's universe (author, 2026-12-12), built the way cosmologists simulate it. Every grain is a
// piece of the book. The universe's size is one number, the scale a, thrown outward at the Bang and
// slowed by its own pull: a follows the Friedmann equation for a closed universe, whose exact answer is
// a cycloid, a = A(1 - cos η), t = B(η - sin η); how far and how long it spreads is set by one
// balance, gravity (Ω, above 1 so the pull wins in the end). Grains sit
// in a frame that grows with a; only the local unevenness of their pull moves them in it, so strands
// and knots gather while everything spreads. Touching grains merge, mass adding; stars light on the
// way out, black holes form on the way in, and as a falls back everything meets: the squeeze, then
// the Bang again. Gravity by Barnes-Hut.
const CYCLE_SOFT = 0.006;
const CYCLE_THETA = 0.9;
const CYCLE_BUCKET = 8;         // bodies a tree leaf holds before it splits
const CYCLE_GRAIN = 0.0016;
const CYCLE_SQUEEZE = 3.2;      // the one body shows, the field fades to black, the dark holds, then the Bang
const CYCLE_ONE = 0.8;          // how long the one body is seen before the fade
const CYCLE_FADE = 1.4;         // how long the fade to black takes
const CYCLE_STAR_TOUCH = 0.12;  // how near two suns must come, as a share of touching, to merge
const CYCLE_LINK = 0.08;         // reach that ties bodies into one galaxy, in the growing frame
const CYCLE_FALL_REACH = 3;    // a body's reach by the end of the fall's own time, times its size
const CYCLE_FALL_PULL = 6;     // strength of the fall's gravity against the free-fall estimate
const CYCLE_FALL_DRAG = 1.5;   // the heat of crowding: share of motion lost per second by the fall's end
const CYCLE_H = 0.2;          // expansion rate where a = 1
const CYCLE_START = 0.02;     // the scale at the Bang, as a share of the largest scale
const CYCLE_HOT = 0.1;        // too hot to clump or stick below this share of the largest scale
const CYCLE_CLUMP = 0.08;     // strength of the local pull, per unit of gravity: suns within a second (author, 2026-12-12)
// Sizes and kinds are set by mass at the scale of this many grains. Past it, more grains are finer dust
// of the same matter, not more lumps: a sun, a hole and every body's size stay what they were, and the
// extra grains are smaller, so they don't all touch at once (author, 2026-12-12: push the count higher).
const CYCLE_REF = 15000;
const CYCLE_RAMP = 1.2;         // seconds over which clumping comes on once the universe cools
const makeUniverse = (weights, omega = 2, random = Math.random) => {
  const n = weights.length;
  const total = weights.reduce((a, b) => a + b, 0) || 1;
  const base = Float64Array.from(weights, w => w / total);
  const mean = 1 / Math.min(n, CYCLE_REF);
  const x = new Float64Array(n), y = new Float64Array(n), vx = new Float64Array(n), vy = new Float64Array(n);
  const m = new Float64Array(n), r = new Float64Array(n);
  const alive = new Uint8Array(n);
  const u = { n, x, y, vx, vy, m, r, alive, mean, count: n, phase: 'bang', clock: 0, a: 0, adot: 0, eta: 0 };
  // The heaviest grain at the Bang: nothing counts as a star until it has outgrown that.
  u.seed = base.reduce((a, b) => Math.max(a, b), 0);
  // What counts as a sun and as a black hole, on a cosmic scale: a few dozen grains are a sun, a few
  // hundred a black hole (author, 2026-12-12: suns within a second, holes soon after).
  u.star = Math.max(10 * mean, 1.2 * u.seed);
  u.hole = Math.max(100 * mean, 4 * u.star);
  const radius = mass => CYCLE_GRAIN * Math.cbrt(mass / mean);
  // Gravity sets the cycloid: largest scale 2A = omega / (omega - 1), and its pace B. A change of
  // gravity keeps the universe at the same point of its cycle, so the picture stays continuous.
  let A = 1, B = 1;
  const place = () => {
    const c = Math.cos(u.eta), s = Math.sin(u.eta);
    u.a = A * (1 - c); u.adot = A * s / (B * (1 - c));
  };
  u.setGravity = value => {
    u.omega = Math.max(1.02, value);
    A = u.omega / (2 * (u.omega - 1)); B = u.omega / (2 * CYCLE_H * Math.pow(u.omega - 1, 1.5));
    u.amax = 2 * A;
    if (u.eta) place();
  };
  u.setGravity(omega);
  const etaStart = Math.acos(1 - 2 * CYCLE_START);
  // The Bang: the grains spread evenly through the frame, a tiny unevenness to seed the clumping.
  u.bang = () => {
    for (let i = 0; i < n; i++) {
      const t = random() * Math.PI * 2, d = Math.sqrt(random());
      x[i] = Math.cos(t) * d; y[i] = Math.sin(t) * d;
      vx[i] = 0; vy[i] = 0;
      m[i] = base[i]; r[i] = radius(base[i]); alive[i] = 1;
    }
    u.count = n; u.phase = 'bang'; u.clock = 0;
    u.eta = etaStart; place();
  };
  // Barnes-Hut tree over the living bodies: per node its box, mass, centre of mass and largest radius.
  // A leaf holds a small bucket of bodies, worked one by one; the bodies sit in the tree's own order,
  // so neighbours in space are worked one after another.
  let cap = 0, nx, ny, ns, nm, ncx, ncy, nr, nkid, nfirst, ncount;
  const grow = need => {
    if (need <= cap) return;
    const old = cap ? [nx, ny, ns, nm, ncx, ncy, nr, nkid, nfirst, ncount] : null;
    cap = need * 2;
    nx = new Float64Array(cap); ny = new Float64Array(cap); ns = new Float64Array(cap); nm = new Float64Array(cap);
    ncx = new Float64Array(cap); ncy = new Float64Array(cap); nr = new Float64Array(cap);
    nkid = new Int32Array(cap * 4); nfirst = new Int32Array(cap); ncount = new Int32Array(cap);
    if (old) [nx, ny, ns, nm, ncx, ncy, nr, nkid, nfirst, ncount].forEach((array, k) => array.set(old[k]));
  };
  let used = 0;
  const perm = new Int32Array(n);
  // Moves the bodies in perm[lo, hi) that pass the test to the front; returns where the rest begin.
  const split = (lo, hi, test) => {
    while (lo < hi) {
      if (test(perm[lo])) lo++;
      else { hi--; const t = perm[lo]; perm[lo] = perm[hi]; perm[hi] = t; }
    }
    return lo;
  };
  const build = (lo, hi, cx, cy, s, depth) => {
    if (used >= cap) grow(used + 1);
    const k = used++;
    let mass = 0, mx = 0, my = 0, big = 0;
    for (let p = lo; p < hi; p++) {
      const i = perm[p];
      mass += m[i]; mx += x[i] * m[i]; my += y[i] * m[i]; if (r[i] > big) big = r[i];
    }
    nx[k] = cx; ny[k] = cy; ns[k] = s; nm[k] = mass; ncx[k] = mx / mass; ncy[k] = my / mass; nr[k] = big;
    nfirst[k] = lo; ncount[k] = hi - lo;
    nkid[k * 4] = nkid[k * 4 + 1] = nkid[k * 4 + 2] = nkid[k * 4 + 3] = -1;
    if (hi - lo <= CYCLE_BUCKET || depth > 40) return k;
    ncount[k] = 0;
    const mid = split(lo, hi, i => !(y[i] > cy));
    const cuts = [lo, split(lo, mid, i => !(x[i] > cx)), mid, split(mid, hi, i => !(x[i] > cx)), hi];
    const h = s / 4;
    for (let q = 0; q < 4; q++) if (cuts[q + 1] > cuts[q]) {
      const c = build(cuts[q], cuts[q + 1], cx + (q & 1 ? h : -h), cy + (q & 2 ? h : -h), s / 2, depth + 1);
      nkid[k * 4 + q] = c;
    }
    return k;
  };
  const ax = new Float64Array(n), ay = new Float64Array(n);
  const stack = new Int32Array(4096);
  const hits = [];
  // Pull of every body on every other, in the growing frame; touch is the frame's reach of a body,
  // larger as the universe is smaller.
  const gravity = touchScale => {
    let lo = Infinity, hi = -Infinity, lo2 = Infinity, hi2 = -Infinity, live = 0;
    for (let i = 0; i < n; i++) if (alive[i]) {
      if (x[i] < lo) lo = x[i]; if (x[i] > hi) hi = x[i]; if (y[i] < lo2) lo2 = y[i]; if (y[i] > hi2) hi2 = y[i];
      perm[live++] = i;
    }
    grow(Math.ceil(live / 2) + 16); used = 0;
    const root = build(0, live, (lo + hi) / 2, (lo2 + hi2) / 2, Math.max(hi - lo, hi2 - lo2, 1e-6) * 1.01, 0);
    hits.length = 0;
    const soft2 = CYCLE_SOFT * CYCLE_SOFT;
    ax.fill(0); ay.fill(0);
    for (let w = 0; w < live; w++) {
      const i = perm[w], xi = x[i], yi = y[i], ri = r[i];
      let fx = 0, fy = 0, top = 0;
      stack[top++] = root;
      while (top) {
        const k = stack[--top];
        const count = ncount[k];
        if (count) {
          for (let p = nfirst[k], end = p + count; p < end; p++) {
            const b = perm[p];
            if (b === i) continue;
            const touch = (ri + r[b]) * touchScale;
            const bx = x[b] - xi, by = y[b] - yi, bd2 = bx * bx + by * by;
            if (b > i && bd2 < touch * touch) hits.push(i, b);
            const e = bd2 + soft2, f = m[b] / (e * Math.sqrt(e));
            fx += bx * f; fy += by * f;
          }
          continue;
        }
        const dx = ncx[k] - xi, dy = ncy[k] - yi, d2 = dx * dx + dy * dy;
        const s = ns[k], reach = (ri + nr[k]) * touchScale + s;
        if (s * s < CYCLE_THETA * CYCLE_THETA * d2 && d2 > reach * reach) {
          const e = d2 + soft2, f = nm[k] / (e * Math.sqrt(e));
          fx += dx * f; fy += dy * f;
        } else {
          for (let q = 0; q < 4; q++) { const c = nkid[k * 4 + q]; if (c !== -1 && top < stack.length) stack[top++] = c; }
        }
      }
      ax[i] = fx; ay[i] = fy;
    }
  };
  // The smooth pull of the whole cloud is what slows a itself, so it is taken out of each grain's pull:
  // what is left is the unevenness, which is what gathers grains into strands and knots.
  const order = new Int32Array(n), dist = new Float64Array(n);
  const smooth = () => {
    let cx = 0, cy = 0, cm = 0, k = 0;
    for (let i = 0; i < n; i++) if (alive[i]) { cx += x[i] * m[i]; cy += y[i] * m[i]; cm += m[i]; }
    cx /= cm; cy /= cm;
    for (let i = 0; i < n; i++) if (alive[i]) { dist[i] = Math.hypot(x[i] - cx, y[i] - cy); order[k++] = i; }
    const sorted = order.subarray(0, k).sort((p, q) => dist[p] - dist[q]);
    let inside = 0;
    const soft2 = CYCLE_SOFT * CYCLE_SOFT;
    for (const i of sorted) {
      const d = dist[i] || 1e-9, f = inside / (d * d + soft2);
      ax[i] += (x[i] - cx) / d * f; ay[i] += (y[i] - cy) / d * f;
      inside += m[i];
    }
  };
  // Two bodies that touch become one: mass and momentum add, the bigger keeps its place in line.
  // Dust and rocks stick to anything; a black hole swallows what reaches it; but two suns merge only
  // in a near head-on meeting, so suns can pass and circle each other and gather into galaxies
  // (author, 2026-12-12).
  const merge = touchScale => {
    for (let h = 0; h < hits.length; h += 2) {
      let p = hits[h], q = hits[h + 1];
      if (!alive[p] || !alive[q]) continue;
      if (m[q] > m[p]) [p, q] = [q, p];
      if (m[q] >= u.star && m[p] < u.hole) {
        const close = (r[p] + r[q]) * touchScale * CYCLE_STAR_TOUCH;
        if ((x[p] - x[q]) ** 2 + (y[p] - y[q]) ** 2 > close * close) continue;
      }
      const t = m[p] + m[q];
      // The bigger body stays where it is and takes the smaller in, so nothing jumps on screen when
      // two meet (author, 2026-12-12: the merge should be seen to happen).
      vx[p] = (vx[p] * m[p] + vx[q] * m[q]) / t; vy[p] = (vy[p] * m[p] + vy[q] * m[q]) / t;
      m[p] = t; r[p] = radius(t); alive[q] = 0; u.count--;
    }
  };
  // The fall (author, 2026-12-12: no zoom to the centre; everything comes together by gravity until
  // there is no space between anything). Past the turn the frame stops shrinking and the picture holds
  // still: each body is pulled by every other, the whole pull and not only its unevenness, so bodies
  // fall toward one another, meet and merge where they actually touch. Gravity is set so the fall
  // takes about as long as the spreading took to slow. As matter crowds, the heat of the crowding
  // swells every body's reach, so nothing circles forever: the last bodies close the gaps between them.
  const beginFall = () => {
    let cx = 0, cy = 0, cm = 0;
    for (let i = 0; i < n; i++) if (alive[i]) { cx += x[i] * m[i]; cy += y[i] * m[i]; cm += m[i]; }
    cx /= cm; cy /= cm;
    let spread = 0;
    for (let i = 0; i < n; i++) if (alive[i]) spread = Math.max(spread, Math.hypot(x[i] - cx, y[i] - cy));
    u.fallTime = Math.PI * B;
    u.fallPull = CYCLE_FALL_PULL * (Math.PI / 2) ** 2 * spread ** 3 / (2 * cm * u.fallTime ** 2);
    u.fallClock = 0;
    u.phase = 'in';
  };
  const fall = dt => {
    const slices = Math.max(1, Math.ceil(dt / 0.01)), h = dt / slices;
    for (let k = 0; k < slices && u.phase === 'in'; k++) {
      u.fallClock += h;
      const late = Math.min(1, u.fallClock / u.fallTime);
      const reach = 1 + (CYCLE_FALL_REACH - 1) * late * late;
      const drag = Math.exp(-CYCLE_FALL_DRAG * late * h);
      gravity(reach);
      for (let i = 0; i < n; i++) if (alive[i]) {
        vx[i] = (vx[i] + ax[i] * u.fallPull * h) * drag; vy[i] = (vy[i] + ay[i] * u.fallPull * h) * drag;
        x[i] += vx[i] * h; y[i] += vy[i] * h;
      }
      merge(reach);
      if (u.count <= 1) crunch();
    }
  };
  // What is left is one: the squeeze.
  const crunch = () => {
    let keep = -1, cx = 0, cy = 0, cm = 0;
    for (let i = 0; i < n; i++) if (alive[i]) {
      cx += x[i] * m[i]; cy += y[i] * m[i]; cm += m[i];
      if (keep === -1 || m[i] > m[keep]) keep = i;
    }
    for (let i = 0; i < n; i++) if (alive[i] && i !== keep) alive[i] = 0;
    x[keep] = cx / cm; y[keep] = cy / cm; vx[keep] = 0; vy[keep] = 0; m[keep] = cm; r[keep] = radius(cm);
    u.count = 1; u.phase = 'squeeze'; u.clock = 0;
  };
  // One step: a moves by the Friedmann equation in small slices (it changes fastest when small);
  // above the hot scale, grains move by the unevenness of the pull, slowed by the expansion itself.
  u.step = dt => {
    u.clock += dt;
    if (u.phase === 'squeeze') {
      if (u.clock >= CYCLE_SQUEEZE) u.bang();
      return;
    }
    if (u.phase === 'in') { fall(dt); return; }
    // Advance η: dη = dt / (B (1 - cos η)), in slices where it moves fast.
    for (let left = dt, guard = 0; left > 1e-9 && guard < 400; guard++) {
      const rate = 1 / (B * (1 - Math.cos(u.eta)));
      const h = Math.min(left, 0.01 / rate);
      u.eta += rate * h; left -= h;
    }
    place();
    const share = u.a / u.amax;
    if (u.phase === 'bang' && share >= CYCLE_HOT) { u.phase = 'out'; u.cooled = 0; }
    if (u.phase === 'out' && u.eta > Math.PI) beginFall();
    if (u.phase === 'bang') return;
    // Bodies reach farther in the frame as the universe is smaller (softened, so the hot start does not
    // fuse everything at once).
    // Clumping comes on over a moment rather than all at once, so the first sticking never stalls
    // the picture.
    u.cooled = (u.cooled || 0) + dt;
    const touchScale = Math.sqrt(u.amax / u.a) * Math.min(1, 0.35 + 0.65 * u.cooled / CYCLE_RAMP);
    gravity(touchScale);
    smooth();
    const pull = CYCLE_CLUMP * u.omega * CYCLE_H * CYCLE_H / (u.a * u.a * u.a);
    const drag = Math.exp(-2 * u.adot / u.a * dt);
    for (let i = 0; i < n; i++) if (alive[i]) {
      vx[i] = (vx[i] + ax[i] * pull * dt) * drag; vy[i] = (vy[i] + ay[i] * pull * dt) * drag;
      x[i] += vx[i] * dt; y[i] += vy[i] * dt;
    }
    merge(touchScale);
  };
  // Galaxies: bodies bigger than dust, linked when within reach of each other (friends of friends),
  // found on a grid. A group of several, holding at least a sun's worth, is a galaxy.
  u.galaxies = (link = CYCLE_LINK) => {
    const ids = [];
    for (let i = 0; i < n; i++) if (alive[i] && m[i] >= 3 * mean) ids.push(i);
    const grid = new Map(), key = (gx, gy) => gx * 100003 + gy;
    for (const i of ids) {
      const k = key(Math.floor(x[i] / link), Math.floor(y[i] / link));
      const cell = grid.get(k); if (cell) cell.push(i); else grid.set(k, [i]);
    }
    const seen = new Uint8Array(n), groups = [];
    for (const start of ids) {
      if (seen[start]) continue;
      seen[start] = 1;
      const members = [start];
      for (let h = 0; h < members.length; h++) {
        const i = members[h], gx = Math.floor(x[i] / link), gy = Math.floor(y[i] / link);
        for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) {
          const cell = grid.get(key(gx + ox, gy + oy));
          if (cell) for (const j of cell) if (!seen[j] && (x[j] - x[i]) ** 2 + (y[j] - y[i]) ** 2 < link * link) { seen[j] = 1; members.push(j); }
        }
      }
      if (members.length < 4) continue;
      let mass = 0;
      for (const i of members) mass += m[i];
      if (mass >= u.star) groups.push(members);
    }
    return groups;
  };
  u.bang();
  return u;
};
// Matter for the cycle: the book's paragraphs, gathered into fewer grains or split into more to make
// the count the reader chose; a grain's mass is its share of the text (author, 2026-12-12).
const CYCLE_MIN = 1000, CYCLE_MAX = 30000, CYCLE_DEFAULT = 15000;
const grainWeights = (lengths, target) => {
  const total = lengths.length, out = [];
  if (target <= total) {
    const bins = new Float64Array(target);
    for (let i = 0; i < total; i++) bins[Math.floor(i * target / total)] += lengths[i];
    for (const b of bins) out.push(80 + b);
  } else {
    for (let i = 0; i < total; i++) {
      const k = Math.floor((i + 1) * target / total) - Math.floor(i * target / total);
      for (let j = 0; j < k; j++) out.push(80 + lengths[i] / k);
    }
  }
  return out;
};
// The cycle drawn: dust, rocks, planets, stars and black holes by mass; the label names the stage.
// The Companion (author, 2026-12-12): one page of tiles for the pages a reader comes back to
// (Summary, Outline, Results, Rights, Boxes, the homepage), reached from one
// link under Notebook instead of a list in the contents.
const COMPANION_VIEW = 'inversion-book-companion';
const COMPANION_ICONS = { 'Summary': 'align-left', 'The S5 Pipeline': 'list-tree', 'Rights': 'scale',
  'Arguments by Conclusion': 'network', 'Boxes': 'layers', 'Reading Companion': 'book-open' };
class CompanionView extends ItemView {
  constructor(leaf, reader) { super(leaf); this.reader = reader; }
  getViewType() { return COMPANION_VIEW; }
  getDisplayText() { return 'Resources'; }
  getIcon() { return 'book-marked'; }
  async onOpen() {
    this.contentEl.empty();
    this.contentEl.addClass('inversion-companion');
    // One band, the pane's own (author, 2026-12-12): the Companion's mark at the left, and of the page
    // controls only the Text button; the Companion has no footnotes, margin notes or Notebook.
    const header = this.headerEl;
    if (header) {
      header.querySelectorAll('.inversion-note-back, .inversion-page-nav').forEach(el => el.remove());
      // The page tabs, none lit, in place of a Companion button (author, 2026-12-14).
      this.reader.drawCompanionTabs(header, '', this.leaf);
      const nav = createDiv({ cls: 'inversion-page-nav' });
      header.insertBefore(nav, header.querySelector('.view-actions'));
      // Text and Theme live in the Contents row only (author, 2026-12-14).
    }
    const grid = this.contentEl.createDiv({ cls: 'inversion-companion-grid' });
    for (const item of resourceNotes(this.app.vault, this.reader.authorWriting)) {
      const tile = grid.createEl('button', { cls: 'inversion-companion-tile', attr: { type: 'button' } });
      setIcon(tile.createSpan({ cls: 'inversion-companion-icon' }), COMPANION_ICONS[item.label] || 'file-text');
      tile.createSpan({ cls: 'inversion-companion-name', text: item.label });
      // The page opens in the Companion's own pane; its back button returns here.
      tile.addEventListener('click', () => {
        const file = this.app.vault.getAbstractFileByPath(item.path);
        if (!(file instanceof TFile)) { new Notice('This page is missing from the reader vault.'); return; }
        this.leaf.bookCompanionPane = true;
        void this.leaf.openFile(file, { active: true, state: { mode: 'preview' } });
      });
    }
  }
}

// The Notes page (author, 2026-12-13): as the editions have it, the book's footnotes under their
// chapters, each section named above its own (each section numbers from 1). Drawn from the footnotes
// the plugin already reads; nothing is written to the vault. A note's number opens its passage.
const NOTES_VIEW = 'inversion-book-notes-page';
class NotesPageView extends ItemView {
  constructor(leaf, reader) { super(leaf); this.reader = reader; }
  getViewType() { return NOTES_VIEW; }
  getDisplayText() { return 'Footnotes'; }
  getIcon() { return 'list'; }
  async onOpen() {
    this.contentEl.empty();
    // The same frame as the Glossary (author, 2026-12-13): its band (tabs at the left, no page name)
    // and Obsidian's own reading column, so margins and headings match the other back-matter pages.
    this.containerEl.addClass('inversion-reference-page');
    this.contentEl.addClass('inversion-notes-backpage');
    if (this.headerEl) { this.headerEl.addClass('has-book-crumb'); this.reader.drawBackMatterTabs(this.headerEl, NOTES_PAGE); }
    const page = this.contentEl.createDiv({ cls: 'markdown-reading-view' })
      .createDiv({ cls: 'markdown-preview-view markdown-rendered is-readable-line-width' })
      .createDiv({ cls: 'markdown-preview-sizer markdown-preview-section inversion-notes-backpage-body' });
    // Obsidian's own title block, as on the Glossary, so the title sits on the same line.
    page.createDiv({ cls: 'markdown-preview-pusher' });
    page.createDiv({ cls: 'mod-header' }).createDiv({ cls: 'inline-title', text: 'Footnotes' });
    const status = page.createDiv({ cls: 'inversion-book-status', text: 'Loading content…' });
    const blocks = (await this.reader.index()).filter(block => block.kind === 'footnote');
    status.remove();
    const where = this.reader.where;
    const order = path => (where && where.has(path) ? where.get(path).index : 1e6);
    const list = [...blocks].sort((a, b) => (order(a.path) - order(b.path)) || (a.number - b.number));
    let chapter = null;
    let section = null;
    // A few dozen at a time, so the page appears at once and fills in.
    const draw = from => {
      if (!this.contentEl.isConnected) return;
      for (const block of list.slice(from, from + 60)) {
        const folder = block.path.includes('/') ? block.path.split('/')[0] : '';
        if (folder !== chapter) { chapter = folder; section = null; page.createDiv({ cls: 'el-h2' }).createEl('h2', { text: appendixLabel(folder) || 'Other' }); }
        if (block.path !== section) {
          section = block.path;
          const name = page.createEl('button', { cls: 'inversion-notes-section', text: appendixLabel(block.path.split('/').pop().replace(/\.md$/u, '')), attr: { type: 'button' } });
          const path = block.path;
          name.addEventListener('click', () => void this.reader.openPage(path));
        }
        this.reader.drawFootnoteRow(page, block, this);
      }
      if (from + 60 < list.length) window.requestAnimationFrame(() => draw(from + 60));
    };
    draw(0);
  }
}

const CYCLE_VIEW = 'inversion-cycle';
// A star's glow and a black hole's ring are drawn once into small pictures, at a few sizes, and stamped
// where each body is; making a fresh gradient for hundreds of bodies every frame was the slow part.
const cycleSprite = (size, inner, stops) => {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const h = size / 2, g = c.getContext('2d'), grad = g.createRadialGradient(h, h, h * inner, h, h, h);
  for (const [at, colour] of stops) grad.addColorStop(at, colour);
  g.fillStyle = grad;
  g.beginPath(); g.arc(h, h, h, 0, Math.PI * 2); g.fill();
  return c;
};
const cycleSprites = () => {
  const levels = (inner, stops) => [8, 16, 32, 64, 128, 256].map(size => cycleSprite(size, inner, stops));
  return {
    star: levels(0, [[0, 'rgba(255, 248, 225, .9)'], [0.35, 'rgba(255, 214, 122, .45)'], [1, 'rgba(255, 190, 90, 0)']]),
    ring: levels(0.9 / 2.4, [[0, 'rgba(255, 170, 90, .95)'], [0.35, 'rgba(255, 110, 50, .35)'], [1, 'rgba(255, 90, 40, 0)']]),
  };
};
// The smallest prepared size at least as large as the body on screen, so a small body stays smooth.
const spriteAt = (g, levels, px, py, device, radius) => {
  let pick = levels[levels.length - 1];
  for (const level of levels) if (level.width >= device * 2) { pick = level; break; }
  g.drawImage(pick, px - radius, py - radius, radius * 2, radius * 2);
};
class CycleView extends ItemView {
  constructor(leaf, plugin) { super(leaf); this.plugin = plugin; }
  getViewType() { return CYCLE_VIEW; }
  getDisplayText() { return 'The cycle'; }
  getIcon() { return 'orbit'; }

  async onOpen() {
    this.contentEl.empty();
    this.contentEl.addClass('inversion-cycle');
    this.canvas = this.contentEl.createEl('canvas');
    this.label = this.contentEl.createDiv({ cls: 'inversion-cycle-stage' });
    // Wheel zooms toward the pointer, drag pans, double-click goes back to the whole view.
    this.zoom = 1; this.panX = 0; this.panY = 0;
    this.canvas.addEventListener('wheel', event => {
      event.preventDefault();
      const next = Math.max(0.2, Math.min(60, this.zoom * Math.exp(-event.deltaY * 0.0015)));
      const box = this.canvas.getBoundingClientRect(), f = next / this.zoom;
      this.panX -= (event.clientX - box.left - box.width / 2 - this.panX) * (f - 1);
      this.panY -= (event.clientY - box.top - box.height / 2 - this.panY) * (f - 1);
      this.zoom = next;
    }, { passive: false });
    this.canvas.addEventListener('pointerdown', event => {
      this.canvas.setPointerCapture(event.pointerId);
      const move = e => { this.panX += e.movementX; this.panY += e.movementY; };
      const up = () => { this.canvas.removeEventListener('pointermove', move); this.canvas.removeEventListener('pointerup', up); };
      this.canvas.addEventListener('pointermove', move);
      this.canvas.addEventListener('pointerup', up);
    });
    this.canvas.addEventListener('dblclick', () => { this.zoom = 1; this.panX = 0; this.panY = 0; });
    // The book's paragraphs are the dust: every block Obsidian has indexed, a longer one heavier.
    this.matter = [];
    for (const file of this.app.vault.getMarkdownFiles()) {
      const sections = this.app.metadataCache.getFileCache(file)?.sections;
      if (sections?.length) {
        for (const block of sections) if (block.type !== 'yaml') this.matter.push(block.position.end.offset - block.position.start.offset);
      } else this.matter.push(file.stat?.size || 0);
    }
    if (!this.matter.length) this.matter = [1, 1];
    const settings = await this.plugin.loadData();
    const saved = Number(settings?.cycleMatter) || CYCLE_DEFAULT;
    this.grains = Math.max(CYCLE_MIN, Math.min(CYCLE_MAX, saved));
    this.gravity = Math.max(1.02, Math.min(5, Number(settings?.cycleGravity) || 2));
    this.universe = makeUniverse(grainWeights(this.matter, this.grains), this.gravity);
    this.flash = 0;
    this.speed = Math.max(0.25, Math.min(3, Number(settings?.cycleSpeed) || 1));
    this.buildMatterControl();
    let last = performance.now();
    // Speed runs the clock faster or slower; a fast clock takes several small steps per frame.
    const frame = now => {
      if (!this.universe) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const run = dt * this.speed, steps = Math.max(1, Math.ceil(run / 0.02)), started = performance.now();
      let ran = 0;
      for (let k = 0; k < steps; k++) {
        const before = this.universe.phase;
        this.universe.step(run / steps);
        ran += run / steps;
        if (before === 'squeeze' && this.universe.phase === 'bang') this.flash = 1;
        // A frame gives the physics about 12 ms: while the universe is crowded the clock runs a little
        // slower, rather than each late frame taking more steps than the last.
        if (performance.now() - started > 12) break;
      }
      this.draw(dt, ran);
      this.frame = window.requestAnimationFrame(frame);
    };
    this.frame = window.requestAnimationFrame(frame);
  }

  async onClose() {
    window.cancelAnimationFrame(this.frame);
    this.universe = null;
    if (this.controls) { this.controls.remove(); this.controls = null; }
  }

  // How much matter, in grains: letting go of the slider sets off a new Bang with that much.
  // Speed, from a quarter to three times, changes the clock at once (author, 2026-12-12).
  // Matter, Speed and Gravity sit in the view's top band, like the book's reading controls (author, 2026-12-12).
  buildMatterControl() {
    if (this.controls) this.controls.remove();
    const box = this.controls = createDiv({ cls: 'inversion-cycle-matter' });
    const header = this.headerEl;
    if (header) header.insertBefore(box, header.querySelector('.view-actions'));
    else this.contentEl.appendChild(box);
    box.createSpan({ text: 'Matter' });
    const slider = box.createEl('input', {
      attr: { type: 'range', min: String(CYCLE_MIN), max: String(CYCLE_MAX), step: '1000', 'aria-label': 'Matter' },
    });
    slider.value = String(this.grains);
    const count = box.createSpan({ cls: 'inversion-cycle-count is-matter' });
    const show = () => count.setText(Number(slider.value).toLocaleString());
    show();
    slider.addEventListener('input', show);
    slider.addEventListener('change', () => {
      this.grains = Number(slider.value);
      this.universe = makeUniverse(grainWeights(this.matter, this.grains), this.gravity);
      this.flash = 1;
      void this.plugin.saveSettings({ cycleMatter: this.grains });
    });
    box.createSpan({ text: 'Speed', cls: 'inversion-cycle-gap' });
    const pace = box.createEl('input', { attr: { type: 'range', min: '0.25', max: '3', step: '0.25', 'aria-label': 'Speed' } });
    pace.value = String(this.speed);
    const paced = box.createSpan({ cls: 'inversion-cycle-count' });
    const showPace = () => paced.setText(`${Number(pace.value)}×`);
    showPace();
    pace.addEventListener('input', () => { this.speed = Number(pace.value); showPace(); });
    pace.addEventListener('change', () => void this.plugin.saveSettings({ cycleSpeed: this.speed }));
    // Gravity: how hard the whole pulls back against the Bang's throw. Just over 1 spreads long and
    // far; higher turns back sooner. It takes effect at once, at the same point of the cycle.
    box.createSpan({ text: 'Gravity', cls: 'inversion-cycle-gap' });
    // Just above 1 the universe spreads for many minutes before it turns; exactly 1 or less, it would
    // never come back, so the cycle stops short of it.
    const weight = box.createEl('input', { attr: { type: 'range', min: '1.02', max: '5', step: '0.01', 'aria-label': 'Gravity' } });
    weight.value = String(this.gravity);
    const weighed = box.createSpan({ cls: 'inversion-cycle-count' });
    const showWeight = () => weighed.setText(Number(weight.value).toFixed(2));
    showWeight();
    weight.addEventListener('input', () => { this.gravity = Number(weight.value); this.universe.setGravity(this.gravity); showWeight(); });
    weight.addEventListener('change', () => void this.plugin.saveSettings({ cycleGravity: this.gravity }));
  }

  draw(dt, run = dt) {
    const u = this.universe, canvas = this.canvas;
    const w = this.contentEl.clientWidth, h = this.contentEl.clientHeight, dpr = window.devicePixelRatio || 1;
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
    }
    const g = canvas.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = '#05060b';
    g.fillRect(0, 0, w, h);

    // The camera follows the centre of mass.
    let cx = 0, cy = 0, cm = 0, biggest = 0;
    for (let i = 0; i < u.n; i++) if (u.alive[i]) {
      cx += u.x[i] * u.m[i]; cy += u.y[i] * u.m[i]; cm += u.m[i];
      if (u.m[i] > biggest) biggest = u.m[i];
    }
    cx /= cm; cy /= cm;
    // The picture grows with the universe, a little less than it does, so the Bang swells from a bright
    // ball to past the screen's edge at its widest, then falls back with it.
    const grown = 1.3 * Math.pow(Math.max(0, u.a / u.amax), 0.6);
    // The view never moves in on its own: readers zoom with the wheel if they want (author, 2026-12-12).
    const base = Math.min(w, h) / 2 / 1.05 * grown;
    const scale = base * this.zoom, ox = w / 2 + this.panX, oy = h / 2 + this.panY;
    const rock = 3 * u.mean, planet = 10 * u.mean, star = u.star, hole = u.hole;

    // Galaxies, drawn first: each swarm held together is a soft haze behind its suns, warmer at a
    // heart where a black hole sits. The swarms are found a few times a second, not every frame.
    this.sinceGalaxies = (this.sinceGalaxies ?? 1) + run;
    if (this.sinceGalaxies > 0.25) { this.sinceGalaxies = 0; this.swarms = u.phase === 'squeeze' ? [] : u.galaxies(); }
    for (const members of this.swarms ?? []) {
      let gx = 0, gy = 0, gm = 0, heart = 0;
      for (const i of members) if (u.alive[i]) { gx += u.x[i] * u.m[i]; gy += u.y[i] * u.m[i]; gm += u.m[i]; if (u.m[i] >= hole) heart = 1; }
      if (!gm) continue;
      gx /= gm; gy /= gm;
      let spread = 0;
      for (const i of members) if (u.alive[i]) spread += u.m[i] * ((u.x[i] - gx) ** 2 + (u.y[i] - gy) ** 2);
      const px = ox + (gx - cx) * scale, py = oy + (gy - cy) * scale;
      const pr = Math.max(6, 2.2 * Math.sqrt(spread / gm) * scale);
      const haze = g.createRadialGradient(px, py, 0, px, py, pr);
      haze.addColorStop(0, heart ? 'rgba(255, 196, 140, .22)' : 'rgba(190, 200, 255, .16)');
      haze.addColorStop(0.45, heart ? 'rgba(200, 150, 190, .09)' : 'rgba(150, 160, 230, .07)');
      haze.addColorStop(1, 'rgba(120, 120, 200, 0)');
      g.fillStyle = haze;
      g.beginPath(); g.arc(px, py, pr, 0, Math.PI * 2); g.fill();
    }

    g.fillStyle = 'rgba(200, 190, 172, .85)';
    const X = u.x, Y = u.y, M = u.m, R = u.r, alive = u.alive;
    for (let i = 0; i < u.n; i++) if (alive[i] && M[i] < rock) {
      g.fillRect(ox + (X[i] - cx) * scale - 0.8, oy + (Y[i] - cy) * scale - 0.8, 1.6, 1.6);
    }
    const sprites = this.sprites || (this.sprites = cycleSprites());
    for (let i = 0; i < u.n; i++) {
      if (!alive[i] || M[i] < rock) continue;
      const px = ox + (X[i] - cx) * scale, py = oy + (Y[i] - cy) * scale, pr = Math.max(1, R[i] * scale), mass = M[i];
      if (mass >= hole) {
        spriteAt(g, sprites.ring, px, py, pr * 2.4 * dpr, pr * 2.4);
        g.fillStyle = '#000000';
        g.beginPath(); g.arc(px, py, pr, 0, Math.PI * 2); g.fill();
      } else if (mass >= star) {
        // A star is a small bright point with a soft halo, never larger than a black hole's ring: a hole
        // holds several stars' mass (author, 2026-12-12: the stars read too big and too bright).
        spriteAt(g, sprites.star, px, py, pr * 1.6 * dpr, pr * 1.6);
      } else {
        // Planets and rocks shine by no light of their own, and a planet is a small thing beside a sun:
        // a fraction of its size, in the dim colour of lit rock (author, 2026-12-12: the blue planets
        // read bigger than the suns).
        g.fillStyle = mass >= planet ? '#9a8f80' : '#7d6a52';
        g.beginPath(); g.arc(px, py, Math.max(1.2, pr * (mass >= planet ? 0.4 : 0.5)), 0, Math.PI * 2); g.fill();
      }
    }
    // Everything grouped as one: the one body is seen for a moment, then the whole field fades to
    // black and the dark holds until the Bang (author, 2026-12-12: smoother, the merge felt first).
    if (u.phase === 'squeeze') {
      const dark = Math.min(1, Math.max(0, (u.clock - CYCLE_ONE) / CYCLE_FADE));
      if (dark > 0) { g.fillStyle = `rgba(0, 0, 0, ${dark * dark * (3 - 2 * dark)})`; g.fillRect(0, 0, w, h); }
    }
    if (this.flash > 0) {
      g.fillStyle = `rgba(255, 246, 228, ${this.flash})`;
      g.fillRect(0, 0, w, h);
      this.flash = Math.max(0, this.flash - dt * 1.6);
    }

    const stage = (u.phase === 'bang' || u.phase === 'out') && u.clock < 0.8 ? 'The Bang'
      : u.phase === 'squeeze' ? 'The squeeze'
      : u.count === 2 && biggest >= hole ? 'The last two'
      : (this.swarms?.length ?? 0) >= 3 ? 'Galaxies'
      : biggest >= hole ? 'Black holes' : biggest >= star ? 'Stars'
      : biggest >= planet ? 'Planets' : biggest >= rock ? 'Rocks' : 'Dust';
    if (this.label.textContent !== stage) this.label.setText(stage);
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
    band.addClass('inversion-book-searchband');
    this.filter = '';
    const box = band.createDiv({ cls: 'inversion-book-querybox' });
    this.input = box.createEl('input', {
      cls: 'inversion-book-query', type: 'search',
      attr: { 'aria-label': 'Search', placeholder: 'Search' },
    });
    this.count = box.createSpan({ cls: 'inversion-book-querycount' });
    this.clear = box.createEl('button', { cls: 'inversion-book-clear', attr: { 'aria-label': 'Clear' } });
    setIcon(this.clear, 'x');
    this.clear.addEventListener('click', () => {
      window.clearTimeout(this.pending);
      this.input.value = '';
      // Clearing resets the whole panel: no kind chosen, the section's own things again.
      if (this.filter) this.setFilter(''); else void this.refresh();
      this.input.focus();
    });
    // The box says how much it searches: every Glossary, Index, Symbols and Bibliography entry and named result.
    const kinds = band.createDiv({ cls: 'inversion-panel-kinds', attr: { role: 'group', 'aria-label': 'Show and search' } });
    // Current page first (author, 2026-12-20): the section's own things, lit while they are shown, so
    // the way back from a list is always in sight. Words in the box search the whole book.
    this.hereButton = kinds.createEl('button', { cls: 'inversion-panel-kind inversion-panel-here', attr: { type: 'button', 'aria-label': 'Current page', 'data-kind': 'here' } });
    setIcon(this.hereButton, 'file-text');
    this.hereButton.addEventListener('click', () => {
      window.clearTimeout(this.pending);
      this.input.value = '';
      box.removeClass('has-text');
      if (this.filter) this.setFilter(''); else { this.syncKinds(); void this.refresh(); }
    });
    this.kindButtons = PANEL_KINDS.map(([kind, name, icon]) => {
      const button = kinds.createEl('button', { cls: 'inversion-panel-kind', attr: { type: 'button', 'aria-label': name, 'data-kind': kind } });
      drawIcon(button, icon);
      button.addEventListener('click', () => {
        // One kind at a time (author, 2026-12-12): a click lists every entry of that kind and a search
        // looks only there; the same button again, or clearing the box, goes back to the section.
        this.setFilter(kind);
      });
      return [kind, name, button];
    });
    this.syncKinds();
    const body = this.contentEl.createDiv({ cls: 'inversion-book-search-body' });
    this.status = body.createDiv({ cls: 'inversion-book-status', attr: { role: 'status' } });
    this.results = body.createDiv({ cls: 'inversion-book-results' });
    // The code column fits the widest code in the list now shown (author, 2026-12-18: no gap after DEF 1).
    let fitting = 0;
    const fitCodes = () => {
      fitting = 0;
      const root = this.results;
      const chips = root.querySelectorAll('.inversion-book-card.has-code .inversion-book-line-code');
      if (!chips.length) return;
      root.addClass('is-measuring-codes');
      let widest = 0;
      for (const chip of chips) widest = Math.max(widest, chip.getBoundingClientRect().width);
      root.removeClass('is-measuring-codes');
      if (widest) root.style.setProperty('--code-col', Math.ceil(widest) + 'px');
    };
    new MutationObserver(() => { if (!fitting) fitting = window.requestAnimationFrame(fitCodes); })
      .observe(this.results, { childList: true, subtree: true });
    // Search once typing pauses, not on every keystroke.
    this.registerDomEvent(this.input, 'input', () => {
      box.toggleClass('has-text', Boolean(this.input.value));
      // Typing searches the whole book, whichever list was open (author, 2026-12-14: a search should
      // never miss because a button was on).
      window.clearTimeout(this.pending);
      if (this.filter && this.input.value.trim()) { this.setFilter(''); return; }
      this.syncKinds();
      this.pending = window.setTimeout(() => void this.refresh(), 140);
    });
    this.registerDomEvent(this.input, 'keydown', event => {
      if (event.key === 'Escape' && this.filter && !this.input.value) { event.preventDefault(); this.setFilter(''); return; }
      if (event.key === 'ArrowDown' || event.key === 'Enter') {
        const first = this.results.querySelector('button');
        if (first) { event.preventDefault(); first.focus(); }
      }
    });
    void this.refresh();
  }

  // The toggles' state, and the search box saying what a search looks through.
  syncKinds() {
    for (const [kind, , button] of this.kindButtons || []) {
      const lit = kind === this.filter;
      button.toggleClass('is-active', lit);
      button.setAttr('aria-pressed', String(lit));
    }
    if (this.hereButton) {
      const here = !this.filter && !(this.input && this.input.value.trim());
      this.hereButton.toggleClass('is-active', here);
      this.hereButton.setAttr('aria-pressed', String(here));
    }
    // Every search box says only Search (author, 2026-12-12).
    this.homePrompt = 'Search';
    if (!this.filter) this.input.setAttr('placeholder', this.homePrompt);
  }

  leaveList() {
    this.filter = '';
    this.count.setText('');
    this.input.setAttr('placeholder', 'Search');
    this.input.parentElement.removeClass('is-list');
  }

  // A list shows its name and count in the box itself; typing replaces it with a search.
  showListName(name, count) {
    this.input.setAttr('placeholder', 'Search');
    this.input.parentElement.addClass('is-list');
  }

  // Nothing typed: one button per list, with its count. A click lists every entry.
  async showHome(generation) {
    if (!this.reader.indexReady && !this.results.childElementCount) this.status.setText('Loading content…');
    const blocks = await this.reader.index();
    if (generation !== this.generation) return;
    // Same section, same book, same notes: what is shown is already right.
    const here = this.reader.currentSection();
    const key = here ? `${here.path}#${here.heading || ''}` : '';
    const last = this.lastHome;
    if (last && last.key === key && last.blocks === blocks && last.stamp === this.reader.notesStamp && this.results.childElementCount) return;
    this.lastHome = { key, blocks, stamp: this.reader.notesStamp };
    this.results.removeClass('is-filtered');
    // With nothing typed, the panel gathers what belongs to the section being read, by kind
    // (author, 2026-12-12); the whole book's lists follow.
    let things = null;
    const section = this.reader.currentSection();
    if (section) {
      try { things = await this.reader.sectionThings(section, blocks); } catch (error) { console.error(TITLE, error); }
      if (generation !== this.generation) return;
    }
    this.status.setText('');
    this.results.empty();
    // Footnotes have no kind button: they always show with the section (author, 2026-12-13).
    const shownKind = kind => !kind || kind === 'footnote' || this.reader.panelKinds.has(kind);
    if (things && things.groups.some(([, list, kind]) => list.length && shownKind(kind))) {
      const head = this.results.createDiv({ cls: 'inversion-book-group inversion-section-panel' });
      const title = head.createEl('button', { cls: 'inversion-section-panel-title', text: things.label, attr: { 'aria-label': 'Go to section' } });
      title.addEventListener('click', () => void this.reader.openPage(section.path, 0, section.heading || ''));
      for (let [name, list, groupKind] of things.groups) {
        if (!list.length || !shownKind(groupKind)) continue;
        // One list under the section's name, no kind headings: each kind shows by its own look (author, 2026-12-13).
        const el = this.results.createDiv({ cls: 'inversion-book-group is-section-run' });
        // Each kind drawn exactly as its own list draws it: collapsed rows that open on a click
        // (author, 2026-12-12). Notes are margin cards, without their section.
        if (name === 'Your notes') {
          for (const item of list) {
            const card = el.createDiv({ cls: 'inversion-margin-note inversion-notes-item inversion-section-note' });
            // A click edits the note in place; the corner arrow opens the whole note (author, 2026-12-14).
            this.reader.showCard(card, this.reader.notes.get(item.path) || item);
          }
          continue;
        }
        if (groupKind === 'footnote') {
          for (const block of list) this.footnoteRow(el, block);
          continue;
        }
        el.addClass('is-compact');
        if (groupKind === 'results') list = [...list].sort(byHome);
        this.wholeEntries = true;
        for (const item of list) this.addBest(el, item, '');
        this.wholeEntries = false;
      }
    }
    // Reading a section: the panel is that section's. Away from the book, or on a page with nothing
    // of its own to show, the whole book's lists (author, 2026-12-14: never an empty panel).
    if (section && things && things.groups.some(([, list, kind]) => list.length && shownKind(kind))) return;
    const home = this.results.createDiv({ cls: 'inversion-book-home' });
    for (const [icon, name, kind] of HOME) {
      const total = kind === 'note' ? this.reader.noteBlocks().length : blocks.filter(block => inSearchList(block, kind)).length;
      if (!total && kind !== 'note') continue;
      const button = home.createEl('button', { cls: 'inversion-book-home-choice', attr: { 'aria-label': `${name}: list all ${total}` } });
      drawIcon(button.createSpan({ cls: 'inversion-book-home-icon' }), icon);
      button.createSpan({ cls: 'inversion-book-home-name', text: name });
      button.createSpan({ cls: 'inversion-book-home-count', text: total.toLocaleString() });
      button.addEventListener('click', () => this.setFilter(kind));
    }
    // No Key here: How to Read's "Reading the Boxes" table is the key, its codes in their colours
    // (author, 2026-12-20).
  }

  async onClose() { this.generation++; window.clearTimeout(this.pending); }

  // Choose a filter; choosing the one already on goes back to All.
  setFilter(kind) {
    this.filter = kind && kind === this.filter ? '' : kind;
    if (!this.filter) this.leaveList();
    this.syncKinds();
    for (const { button, kind: own, prompt } of this.filterButtons || []) {
      const on = own === this.filter;
      button.toggleClass('is-active', on);
      button.setAttr('aria-pressed', String(on));
      if (on) this.input.setAttr('placeholder', 'Search');
      if (this.count) this.count.setText('');
    }
    void this.refresh();
    this.input.focus();
  }

  // A filter: the whole page's entries, in the page's own order, narrowed by what is typed.
  async showFiltered(query, generation) {
    const filter = this.filter;
    const name = (HOME.find(f => f[2] === filter) || FILTERS.find(f => f[2] === filter))[1];
    if (!this.reader.indexReady) this.status.setText('Loading content…');
    // The Boxes list is one run in book order: no Inputs, Results, Moves switch (author, 2026-12-13).
    const family = '';
    const blocks = (await this.reader.index()).filter(block => inSearchList(block, filter) && (!family || resultFamily(block) === family));
    if (generation !== this.generation) return;
    let list = blocks;
    if (query) {
      const words = [...new Set(searchWords(query))];
      const symbols = symbolChars(query);
      list = blocks.filter(block => symbols.every(char => (block.sym || '').includes(char))
        && words.every(word => block.key.includes(word) || block.body.includes(word) || normalize(block.sym || '').includes(word)));
      // Entries whose name holds the words come first.
      const named = block => words.every(word => block.key.includes(word));
      list = [...list.filter(named), ...list.filter(block => !named(block))];
    }
    this.results.empty();
    this.results.addClass('is-filtered');
    this.showListName(family ? RESULT_FAMILIES.find(([key]) => key === family)[1] : name, blocks.length);
    this.status.setText(list.length ? '' : 'No matches.');
    if (!list.length) return;
    const el = this.results.createDiv({ cls: 'inversion-book-group' });
    // Symbols, Glossary, Index and Results: one line per entry, opened in place (author, 2026-12-11).
    if (COMPACT_LISTS.has(filter)) { this.drawCompact(el, filter, list, query, generation); return; }
    const draw = from => {
      this.wholeEntries = true;
      for (const hit of list.slice(from, from + SHOWN_AT_ONCE)) this.addBest(el, hit, query);
      this.wholeEntries = false;
      if (from + SHOWN_AT_ONCE < list.length) {
        const more = el.createEl('button', { cls: 'inversion-book-more', text: `Show more · ${list.length - from - SHOWN_AT_ONCE} left` });
        more.addEventListener('click', () => { more.remove(); draw(from + SHOWN_AT_ONCE); });
      }
    };
    draw(0);
  }

  // Results, Inputs or Moves: one family of boxes at a time, remembered.
  drawFamilySwitch() {
    const family = this.reader.resultsFamily || 'results';
    const row = this.results.createDiv({ cls: 'inversion-results-order is-family', attr: { role: 'group', 'aria-label': 'Kind of box' } });
    for (const [key, label] of RESULT_FAMILIES) {
      const b = row.createEl('button', { cls: 'inversion-results-order-choice', text: label, attr: { type: 'button', 'aria-pressed': String(key === family) } });
      b.toggleClass('is-active', key === family);
      b.addEventListener('click', () => {
        if (key === (this.reader.resultsFamily || 'results')) return;
        this.reader.resultsFamily = key;
        void this.reader.saveSettings({ resultsFamily: key });
        void this.refresh();
      });
    }
  }

  // Book order (by chapter) or By type (theorems, propositions…), remembered.
  drawOrderSwitch() {
    const order = this.reader.resultsOrder || 'book';
    const row = this.results.createDiv({ cls: 'inversion-results-order', attr: { role: 'group', 'aria-label': 'Order' } });
    for (const [key, label] of RESULT_ORDERS) {
      const b = row.createEl('button', { cls: 'inversion-results-order-choice', text: label, attr: { type: 'button', 'aria-pressed': String(key === order) } });
      b.toggleClass('is-active', key === order);
      b.addEventListener('click', () => {
        if (key === (this.reader.resultsOrder || 'book')) return;
        this.reader.resultsOrder = key;
        void this.reader.saveSettings({ resultsOrder: key });
        void this.refresh();
      });
    }
  }

  // A compact list draws its rows in batches as the panel scrolls, so a long list opens at once.
  // The Index and Results get group headings (letters, chapters) and a strip that jumps to each.
  drawCompact(el, filter, list, query, generation) {
    el.addClass('is-compact');
    if (this.listObserver) this.listObserver.disconnect();
    const order = filter === 'results' ? 'book' : '';
    const letters = filter === 'index';
    // No chapter titles in the Boxes list: one line after another, all the way down (author, 2026-12-13).
    const groupOf = letters ? indexLetter : order === 'type' ? resultType : null;
    if (order === 'book') list = [...list].sort(byHome);
    if (order === 'type') list = [...list].sort((a, b) => (RESULT_TYPES.indexOf(resultType(a)) + 99) % 99 - (RESULT_TYPES.indexOf(resultType(b)) + 99) % 99 || byHome(a, b));
    const heads = new Map();
    const firstAt = new Map();
    if (groupOf) list.forEach((hit, i) => { const g = groupOf(hit); if (!firstAt.has(g)) firstAt.set(g, i); });
    let drawn = 0;
    let last = null;
    const sentinel = createDiv({ cls: 'inversion-book-sentinel' });
    const drawTo = end => {
      if (generation !== this.generation) return;
      sentinel.remove();
      const stop = Math.min(end, list.length);
      this.wholeEntries = true;
      for (; drawn < stop; drawn++) {
        const hit = list[drawn];
        if (groupOf) {
          const g = groupOf(hit);
          if (g !== last) { last = g; heads.set(g, el.createDiv({ cls: 'inversion-book-group-head', text: order === 'book' ? (appendixLabel(g) || 'Other') : order === 'type' ? RESULT_TYPE_NAMES[g] : g })); }
        }
        this.addBest(el, hit, query);
      }
      this.wholeEntries = false;
      if (drawn < list.length) el.appendChild(sentinel);
    };
    // The Index's letters as a rail down the panel's right edge (author, 2026-12-19): click a letter, or hold
    // and drag along the rail; a large letter beside it shows where the list lands. Letters with no entries are dim.
    if (this.letterRail) { this.letterRail.remove(); this.letterRail = null; }
    const railBody = this.results.parentElement;
    if (railBody) railBody.removeClass('has-letter-rail');
    if (letters && !query && firstAt.size > 1 && railBody && railBody.parentElement) {
      const keys = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', ...(firstAt.has('#') ? ['#'] : [])];
      const host = railBody.parentElement;
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      const rail = host.createDiv({ cls: 'inversion-letter-rail', attr: { role: 'navigation', 'aria-label': 'Letters' } });
      this.letterRail = rail;
      railBody.addClass('has-letter-rail');
      const jump = key => {
        drawTo(firstAt.get(key) + BATCH);
        const head = heads.get(key);
        if (head) railBody.scrollTop += head.getBoundingClientRect().top - railBody.getBoundingClientRect().top - 4;
      };
      const buttons = keys.map(key => {
        const button = rail.createEl('button', { cls: 'inversion-letter-rail-key', text: key, attr: { type: 'button', 'aria-label': key, tabindex: '-1' } });
        if (!firstAt.has(key)) button.addClass('is-empty');
        button.addEventListener('keydown', event => { if ((event.key === 'Enter' || event.key === ' ') && firstAt.has(key)) { event.preventDefault(); jump(key); } });
        return button;
      });
      if (buttons.length) buttons.find(b => !b.hasClass('is-empty'))?.setAttr('tabindex', '0');
      const bubble = rail.createDiv({ cls: 'inversion-letter-bubble', attr: { 'aria-hidden': 'true' } });
      let dragging = false, lastKey = '';
      const move = event => {
        const r = rail.getBoundingClientRect();
        const i = Math.max(0, Math.min(keys.length - 1, Math.floor((event.clientY - r.top) / r.height * keys.length)));
        const key = keys[i];
        bubble.setText(key);
        bubble.style.top = Math.max(0, Math.min(r.height, event.clientY - r.top)) + 'px';
        bubble.addClass('is-on');
        bubble.toggleClass('is-empty', !firstAt.has(key));
        if (key !== lastKey && firstAt.has(key)) { lastKey = key; jump(key); }
      };
      rail.addEventListener('pointerdown', event => { dragging = true; lastKey = ''; rail.setPointerCapture(event.pointerId); move(event); event.preventDefault(); });
      rail.addEventListener('pointermove', event => { if (dragging) move(event); });
      const end = () => { dragging = false; bubble.removeClass('is-on'); };
      rail.addEventListener('pointerup', end);
      rail.addEventListener('pointercancel', end);
      const place = () => {
        rail.style.top = (railBody.offsetTop + 8) + 'px';
        rail.style.height = Math.max(120, railBody.clientHeight - 16) + 'px';
      };
      place();
      const resize = new ResizeObserver(place);
      resize.observe(railBody);
      // The rail goes when its list does.
      const gone = new MutationObserver(() => {
        if (el.isConnected) return;
        rail.remove(); resize.disconnect(); gone.disconnect(); railBody.removeClass('has-letter-rail');
        if (this.letterRail === rail) this.letterRail = null;
      });
      gone.observe(this.results, { childList: true });
    }
    drawTo(BATCH);
    this.listObserver = new IntersectionObserver(entries => {
      if (generation !== this.generation) { this.listObserver?.disconnect(); return; }
      if (entries.some(entry => entry.isIntersecting)) drawTo(drawn + BATCH);
    }, { rootMargin: '0px 0px 900px 0px' });
    this.listObserver.observe(sentinel);
  }

  addLink(parent, icon, name, path) {
    const button = parent.createEl('button', { cls: 'inversion-book-icon', attr: { 'aria-label': name } });
    setIcon(button, icon);
    button.addEventListener('click', () => void (path === CONTENTS ? this.reader.showContentsPanel() : this.reader.openPage(path)));
  }

  footnoteRow(parent, block) {
    const row = this.reader.drawFootnoteRow(parent, block, this);
    this.reader.bindCardRow(row, block);
  }

  addBest(parent, hit, query) {
    if (hit.kind === 'footnote') { this.footnoteRow(parent, hit); return; }
    const card = parent.createDiv({ cls: `inversion-book-card is-${hit.kind}` });
    // A named result carries its box's colour, as in the book (author, 2026-12-12).
    if (hit.kind === 'reference' && hit.boxType) card.style.setProperty('--row-tone', `var(--box-${boxTone(hit)}, var(--box-neutral))`);
    this.drawCard(card, hit);
    const head = card.querySelector('.inversion-book-card-head');
    if (!['reference','glossary','symbol','index','bibliography'].includes(hit.kind)) {
      head.addClass('is-static');
      card.createDiv({ cls: 'inversion-book-excerpt', text: hit.full || hit.snippet || '' });
      return;
    }
    card.addClass('is-line');
    if (hit.kind === 'reference') {
      // The label leads the row in its box colour (author, 2026-12-12); a type without labels shows its short name.
      const short = shownLabel(hit.preprintLabel) || hit.bookCode || RESULT_SHORT[resultType(hit)] || '';
      if (short) {
        const chip = head.createSpan({ cls: 'inversion-book-line-code' + (hit.preprintLabel || hit.bookCode ? '' : ' is-type'), text: short });
        head.prepend(chip);
        card.addClass('has-code');
      }
    }
    if (hit.kind === 'glossary' && hit.bookCode) {
      card.style.setProperty('--row-tone', 'var(--box-definition, var(--box-neutral))');
      head.prepend(head.createSpan({ cls: 'inversion-book-line-code', text: hit.bookCode }));
      card.addClass('has-code');
    }
    if (hit.kind === 'glossary') {
      const label = head.querySelector('.inversion-book-result-label');
      const parts = hit.label.match(/^(.*\S)\s*\((?:of\s+(?:a|an|the)\s+)?([^)]+)\)$/u);
      if (label && parts && label.firstChild && label.firstChild.nodeType === 3) {
        // An acronym with its full name in brackets ("PSR (Principle of Sufficient Reason)") leads
        // with the name; the acronym goes quiet beside it (author, 2026-12-11).
        const acronym = /^[A-Z]{2,}$/u.test(parts[1]) && /\s/u.test(parts[2]);
        label.firstChild.textContent = acronym ? parts[2] : parts[1];
        const quiet = createSpan({ cls: 'inversion-book-qualifier', text: acronym ? parts[1] : parts[2] });
        label.insertBefore(quiet, label.firstChild.nextSibling);
      }
    }
    this.reader.bindCardRow(head, hit, hit.kind === 'index' ? body => this.drawPlaces(body, hit) : null);
  }

  drawCard(card, hit) {
    const head = card.createEl('button', { cls: 'inversion-book-card-head', attr: { type: 'button' } });
    const symbolName = hit.kind === 'symbol' ? (hit.label.split(' · ').slice(1).join(' · ') || '') : '';
    if (hit.kind === 'symbol') {
      head.createSpan({ cls: 'inversion-book-symbol', text: hit.sym || hit.label.split(' · ')[0] });
      // The reading word in the term's colour, its bracketed name quiet beside it, as a Glossary row
      // shows term and type (author, 2026-12-14).
      if (symbolName) {
        const title = head.createSpan({ cls: 'inversion-book-symbol-title' });
        const split = symbolName.match(/^(.*?\S)\s*(\([^)]*\))$/u);
        title.createSpan({ cls: 'inversion-book-symbol-word', text: split ? split[1] : symbolName });
        if (split) title.createSpan({ cls: 'inversion-book-symbol-gloss', text: ' ' + split[2] });
      }
      setIcon(head.createSpan({ cls: 'inversion-book-kind', attr: { 'aria-label': 'Symbol' } }), CARD_ICONS.symbol);
    } else {
      const proof = hit.kind === 'reference' && resultType(hit) === 'argument' && hit.label.includes(' · ');
      const label = head.createSpan({ cls: 'inversion-book-result-label', text: proof ? hit.label.split(' · ')[0] : hit.label });
      if (proof) {
        label.addClass('inversion-proof-title');
        label.createEl('em', { text: hit.label.split(' · ').slice(1).join(' · ') });
      }
      // The word, then its kind, as the Glossary itself writes it: Change · Concept (author, 2026-12-12).
      if (hit.kind === 'glossary') label.createSpan({ cls: 'inversion-glossary-kind', text: ` · ${glossaryShort(hit)}` });
      if (hit.boxType && hit.kind === 'reference') {
        const name = hit.boxType.split(';')[0].replace(/\s+within\b.*$/u, '').trim();
        const type = (normalize(name).match(/\b(definition|theorem|corollary|proposition|lemma|principle|premise|identification|disjunction|argument|condition|right|dissolution|question)\b/u) || [, 'concept'])[1];
        if (name) label.createSpan({ cls: 'inversion-type-tag', text: name, attr: { 'data-type': type } });
      }
      const icon = CARD_ICONS[hit.kind];
      // A Glossary term leads with the book, quiet; its kind follows the term, grayed (author, 2026-12-13).
      if (hit.kind === 'glossary') setIcon(head.createSpan({ cls: 'inversion-book-kind', attr: { 'aria-label': 'Glossary' } }), icon);
      else if (icon) drawIcon(head.createSpan({ cls: 'inversion-book-kind', attr: { 'aria-label': sourceLabel(hit) } }), icon);
      else head.createSpan({ cls: `inversion-book-source is-${hit.kind}`, text: sourceLabel(hit) });
    }
  }

  drawPlaces(card, hit) {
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

  // A list's title row: back to the lists, then its name and count.
  listHead(name, count) {
    const top = this.results.createDiv({ cls: 'inversion-book-list-head' });
    const back = top.createEl('button', { cls: 'inversion-book-back', attr: { 'aria-label': 'Back' } });
    setIcon(back, 'arrow-left');
    top.createSpan({ cls: 'inversion-book-group-title', text: `${name} · ${count.toLocaleString()}` });
    back.addEventListener('click', () => { this.setFilter(''); });
  }

  // Every note, grouped under its section in book order (author, 2026-12-05). Each note shows its
  // letter and text; click it to edit, the x deletes it, the arrow opens its passage.
  showAllNotes() {
    this.generation++;
    this.results.empty();
    this.results.removeClass('is-filtered');
    const notes = this.reader.noteBlocks();
    if (this.filter === 'note') this.showListName('Margin notes', notes.length);
    this.status.setText(notes.length ? '' : 'No notes yet. Highlight words, then click the highlight to add a note.');
    if (!notes.length) return;
    const pages = new Map();
    for (const note of notes) {
      if (!pages.has(note.page)) pages.set(note.page, []);
      pages.get(note.page).push(note);
    }
    for (const [page, list] of pages) {
      const group = this.results.createDiv({ cls: 'inversion-notes-page' });
      const title = group.createEl('button', { cls: 'inversion-notes-page-title', text: appendixLabel(list[0].title), attr: { 'aria-label': 'Open section' } });
      title.addEventListener('click', () => void this.reader.openPage(page));
      for (const copy of list) {
        const note = (this.reader.notes && this.reader.notes.get(copy.path)) || copy;
        this.reader.showCard(group.createDiv({ cls: 'inversion-margin-note inversion-notes-item' }), note);
      }
    }
  }




  async refresh() {
    const generation = ++this.generation;
    this.input.parentElement.toggleClass('has-text', Boolean(this.input.value));
    const query = this.input.value.trim();
    // Any other view of the panel means the section's view must draw afresh next time.
    if (this.filter || query) this.lastHome = null;
    if (this.filter === 'note') { this.showAllNotes(); return; }
    if (this.filter) {
      try { await this.showFiltered(query, generation); } catch (error) {
        if (generation === this.generation) this.status.setText('The book could not be searched. Try again.');
        console.error(TITLE, error);
      }
      return;
    }
    if (!query) {
      try { await this.showHome(generation); } catch (error) { console.error(TITLE, error); }
      return;
    }
    this.results.removeClass('is-filtered');
    if (!this.reader.indexReady) this.status.setText('Loading content…');
    try {
      const on = this.reader.panelKinds;
      const every = on.size === PANEL_KINDS.length || !on.size;
      const indexed = await this.reader.index();
      const blocks = [...indexed.filter(block => every || [...on].some(kind => inSearchList(block, kind))), ...this.reader.noteBlocks()];
      if (generation !== this.generation) return;
      const authors = every || on.has('index') ? authorResults(indexed.citations,query) : [];
      const citedLines = new Set(authors.flatMap(a=>a.works.flatMap(w=>w.places.map(p=>p.path+'#'+p.line))));
      const searchInput = authors.length ? blocks.filter(b=>!['passage','footnote'].includes(b.kind)||!citedLines.has(b.path+'#'+b.line)) : blocks;
      const { best, notes, sections, mentions, typeList } = searchBook(searchInput, query);
      this.results.empty();
      if (authors.length) {
        const visit = place => void this.reader.openPage(place.path,place.line);
        authorCards(this.results,authors,visit,(box,work,add)=>{
          if (work.entry) add(box,'button','Bibliography ↗','iog-place').onclick=()=>visit(work.entry);
        });
      }
      this.status.setText(authors.length || best.length || notes.length || sections.length || mentions.length ? '' : 'No matches.');
      const group = title => {
        const el = this.results.createDiv({ cls: 'inversion-book-group' });
        if (title) el.createDiv({ cls: 'inversion-book-group-title', text: title });
        return el;
      };

      if (best.length && typeList) {
        const el = group(typeList === 'Symbols' ? `Symbols · ${best.length}` : `${best.length} ${typeList.toLowerCase()} boxes`);
        el.addClass('is-compact');
        for (const hit of best) this.addBest(el, hit, query);
      } else if (best.length) {
        // Every hit looks as it does in its own list, under that list's name (author, 2026-12-12).
        // A concept card that repeats a Glossary entry found here is left to the Glossary.
        const word = hit => normalize(hit.label.split(' · ')[0]);
        const glossed = new Set(best.filter(hit => hit.kind === 'glossary').map(word));
        const shown = best.filter(hit => !(hit.kind === 'reference' && !inSearchList(hit, 'results') && glossed.has(word(hit))));
        const lists = [['Results', 'reference'], ['Glossary', 'glossary'], ['Symbols', 'symbol'], ['Index', 'index'], ['Bibliography', 'bibliography']]
          .map(([name, kind]) => [name, kind, shown.filter(hit => hit.kind === kind)])
          .filter(([, , hits]) => hits.length)
          .sort((a, b) => shown.indexOf(a[2][0]) - shown.indexOf(b[2][0]));
        for (const [name, kind, hits] of lists) {
          const el = group('');
          el.createDiv({ cls: 'inversion-book-group-title is-section-kind', text: name });
          if (kind !== 'bibliography') el.addClass('is-compact');
          for (const hit of hits) this.addBest(el, hit, query);
        }
      }
      if (notes.length) {
        const el = group('Margin notes');
        for (const note of notes) this.addNote(el, note, query);
      }
      if (sections.length) {
        const el = group('Sections');
        el.addClass('is-sections');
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
        details.createEl('summary', { cls: 'inversion-book-group-title', text: `${authors.length ? "Other mentions" : "Every mention"} · ${total} on ${mentions.length} ${mentions.length === 1 ? 'page' : 'pages'}` });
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

// "Established in §1.2." closes a glossary entry; it is where to go, so a card moves it out of the
// text to a footer line under the rule, as Depends on sits (author, 2026-12-19). The Glossary page
// itself keeps it in the entry.
// Every such closing line goes there, whatever its first words: "Defined in §1.2; kept apart from
// possibility in §2.1.", "Engaged in §10.2.1.", "Scoped in", "Developed in", and the rest (author, 2026-12-20).
const WHERE_LEAD = /(?:^|[.!?]["\u201d\u2019)]?\s+)(Established(?: conditionally)? in|Defined in|Engaged in|Scoped in|Developed (?:in|across)|Used in|Named in|Applied across) /gu;
function splitEstablished(body) {
  if (!body || body.querySelector('.is-established')) return;
  const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
  let node, last = null, lastAt = 0, lastLabel = '';
  while ((node = walker.nextNode())) {
    WHERE_LEAD.lastIndex = 0;
    let m;
    while ((m = WHERE_LEAD.exec(node.nodeValue))) { last = node; lastAt = m.index + m[0].length - m[1].length - 1; lastLabel = m[1]; }
  }
  if (!last) return;
  // Only the entry's last sentence: no sentence may start after it.
  const after = last.nodeValue.slice(lastAt);
  let rest = after;
  for (let n = last; (n = nextText(body, n));) rest += n.parentElement && n.parentElement.closest('a') ? 'L' : n.nodeValue;
  if (/[.!?]\s+[A-Z*]/u.test(rest.replace(/\.\s*$/u, ''))) return;
  const block = (last.parentElement && last.parentElement.closest('p')) || body;
  if (!body.contains(block)) return;
  const range = document.createRange();
  range.setStart(last, lastAt);
  range.setEnd(block, block.childNodes.length);
  const tail = range.extractContents();
  if (block === body) {
    const p = document.createElement('p');
    while (body.firstChild) p.appendChild(body.firstChild);
    body.appendChild(p);
  }
  const foot = document.createElement('p');
  foot.className = 'inversion-card-footer is-established';
  const label = foot.appendChild(document.createElement('strong'));
  label.textContent = lastLabel;
  foot.appendChild(tail);
  const head = foot.childNodes[1];
  if (head && head.nodeType === 3) head.nodeValue = ' ' + head.nodeValue.slice(head.nodeValue.indexOf(lastLabel) + lastLabel.length).replace(/^\s*/u, '');
  const texts = [];
  const w2 = document.createTreeWalker(foot, NodeFilter.SHOW_TEXT);
  while ((node = w2.nextNode())) texts.push(node);
  const end = texts[texts.length - 1];
  if (end) end.nodeValue = end.nodeValue.replace(/\.\s*$/u, '');
  const before = body.lastElementChild;
  if (before && before.lastChild && before.lastChild.nodeType === 3) before.lastChild.nodeValue = before.lastChild.nodeValue.replace(/\s+$/u, '');
  body.appendChild(foot);
}
function nextText(root, node) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  w.currentNode = node;
  return w.nextNode();
}
const DEPENDENCY_FOOTER = /^(?:Depends on|Dependency routes|Feeds into|Used by):?$/iu;
// Every labelled line that closes a box reads as one footer, whatever its label: Dissolves, Applies to,
// Relation and Diagnoses look as Depends on does (author, 2026-12-21). Only a run of such lines at the
// box's end counts, since a few open a box ("Applies to: any account") or sit above its Scope paragraph.
const BOX_FOOTER_LABEL = /^(?:Depends on|Dependency routes|Feeds into|Used by|Dissolves|Applies to|Relation|Diagnoses|Priced by):?$/iu;
function footerStart(parts) {
  const lead = part => part.matches('p') ? part.firstElementChild?.textContent.trim() || '' : '';
  let start = parts.findIndex(part => part.matches('p') && part.firstElementChild && (DEPENDENCY_FOOTER.test(lead(part)) ||
    /^Scope[.:]?$/iu.test(lead(part)) || part.matches('.inversion-proof-links')));
  let run = parts.length;
  while (run > 1 && (BOX_FOOTER_LABEL.test(lead(parts[run - 1])) || parts[run - 1].matches('.inversion-proof-links'))) run--;
  if (run < parts.length && (start < 0 || run < start)) start = run;
  return start;
}

function dependencyIndex(targets) {
  const names = new Map(Object.entries(targets || {}).map(([name, target]) => [name.toLowerCase(), target]));
  if (!names.size) return null;
  const words = [...names.keys()].map(s => s.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&')).join('|');
  return { names, pattern: new RegExp('\\b(?:' + words + ')\\b', 'gi') };
}

function styleDependency(link, short) {
  const tag = short.match(/^([A-Z]+) \d+(?:\.\d+)?$/u)?.[1];
  const type = { THM: 'theorem', COR: 'corollary', LEM: 'lemma', PRO: 'proposition',
    PRI: 'principle', PRE: 'neutral', ARG: 'neutral', DEF: 'neutral', CON: 'neutral',
    IDN: 'identification', RGT: 'right', DSJ: 'neutral', DGN: 'neutral', DSL: 'dissolution' }[tag];
  if (!type) return;
  link.textContent = short;
  link.style.setProperty('--dep-tone', 'var(--box-' + type + ')');
  link.classList.add('inversion-dep-link', 'has-code');
}

function linkCardNames(row, index, codes, labels, app, sourcePath) {
  const doc = row.ownerDocument;
  const codeFor = file => shownLabel(labels?.[file.basename] || bookCodeFor(codes, file.basename));
  function makeLink(path) {
    if (!path) return null;
    const target = 'Reference/' + path;
    const file = app.vault.getAbstractFileByPath(target + '.md');
    if (!file || !codeFor(file)) return null;
    const a = doc.createElement('a');
    a.className = 'internal-link';
    a.dataset.href = target;
    a.setAttribute('href', target);
    styleDependency(a, codeFor(file));
    return a;
  }
  for (const a of row.querySelectorAll('a.internal-link[data-href]')) {
    const file = app.metadataCache.getFirstLinkpathDest(a.dataset.href, sourcePath);
    if (file && REFERENCE.test(file.path)) {
      styleDependency(a, codeFor(file));
      continue;
    }
    // A combined locator stays clickable beside the new card link.
    const match = a.textContent.trim().match(/^(.+?)(?: \(§([\d.]+)\))?$/u);
    if (!match) continue;
    const [, name, section] = match;
    const path = index.names.get(name.toLowerCase()) ||
      ((name === 'Change' && section === '1.3') || (name === 'Grounding' && section === '1.5.4')
        ? 'Definitions/' + name : null);
    const card = makeLink(path);
    if (!card) continue;
    if (!section) a.replaceWith(card);
    else {
      a.textContent = '§' + section;
      a.before(card, ' (');
      a.after(')');
    }
  }
  const walker = doc.createTreeWalker(row, 4);
  const nodes = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement.closest('a, code, sup, .math, mjx-container')) nodes.push(node);
  }
  for (const node of nodes) {
    for (const match of [...node.data.matchAll(index.pattern)].reverse()) {
      const card = makeLink(index.names.get(match[0].toLowerCase()));
      if (!card) continue;
      const text = node.splitText(match.index);
      text.splitText(match[0].length);
      text.replaceWith(card);
    }
  }
}

// A section can introduce several definitions. Only promote a whole name
// when the card and its stated section agree. Keep the original § link.
async function linkDefinitionDependencies(el, codes, app, sourcePath, index, labels) {
  if (!codes) return;
  for (const row of el.matches('p') ? [el] : el.querySelectorAll('p')) {
    const lead = row.firstElementChild;
    if (lead?.tagName !== 'STRONG' || !DEPENDENCY_FOOTER.test(lead.textContent.trim())) continue;
    if (index) linkCardNames(row, index, codes, labels, app, sourcePath);
    if (!/^Depends on:?$/iu.test(lead.textContent.trim())) continue;
    for (const link of row.querySelectorAll('a.internal-link[data-href]')) {
      const section = link.textContent.trim().match(/^§(\d+(?:\.\d+)*)$/u)?.[1];
      const before = link.previousSibling;
      let anchor = link, file;
      if (section) {
        if (before?.nodeType !== 3 || !/^\)/u.test(link.nextSibling?.textContent || '')) continue;
        const match = before.data.match(/(^|;\s*)([^;()]+?)\s+\($/u);
        if (!match || (!match[1] && before.previousSibling !== lead)) continue;
        const phrase = match[2].trim();
        // A phrase that names a defined thing's feature cites that definition (author, 2026-12-18).
        const name = (Object.hasOwn(codes.aliasOf || {}, phrase) && codes.aliasOf[phrase]) || phrase;
        if (!bookCodeFor(codes, name).startsWith('DEF ')) continue;
        file = app.vault.getAbstractFileByPath('Reference/Definitions/' + name + '.md');
        if (!file || file.basename !== name) continue;
        const raw = await app.vault.cachedRead(file).catch(() => '');
        if (link.previousSibling !== before || !before.data.endsWith(match[0])) continue;
        if (raw.match(/^Stated at \[§(\d+(?:\.\d+)*)\b/mu)?.[1] !== section) continue;
        const target = file.path.slice(0, -3);
        anchor = row.ownerDocument.createElement('a');
        anchor.className = 'internal-link';
        anchor.dataset.href = target;
        anchor.setAttribute('href', target);
        const text = before.splitText(match.index + match[0].indexOf(phrase));
        text.splitText(phrase.length);
        text.replaceWith(anchor);
      } else {
        file = app.metadataCache.getFirstLinkpathDest(link.dataset.href, sourcePath);
        if (!file || !file.path.startsWith('Reference/Definitions/')) continue;
      }
      const code = bookCodeFor(codes, file.basename);
      if (!code.startsWith('DEF ')) continue;
      anchor.textContent = code;
      anchor.classList.add('inversion-dep-link', 'has-code');
      anchor.style.setProperty('--dep-tone', 'var(--box-neutral)');
    }
  }
}
// On a card, a dependency shown by its code needs no section beside it: "COR 1", not "COR 1 (§2.1.1)",
// so Depends on reads as Supports does. A plain name keeps its section (author, 2026-12-18).
function dropCodedSections(p) {
  for (const code of [...p.querySelectorAll('a.has-code')]) {
    const open = code.nextSibling, sec = open?.nextSibling, close = sec?.nextSibling;
    if (open?.nodeType !== 3 || !/^\s*\($/u.test(open.data) || sec?.nodeType !== 1 || !/^§/u.test(sec.textContent.trim())) continue;
    if (close?.nodeType !== 3 || !close.data.startsWith(')')) continue;
    open.remove();
    sec.remove();
    close.data = close.data.slice(1);
  }
  // Between two codes, a space as in Supports ("COR 1 DEF 2"), not "; " (author, 2026-12-18).
  for (const code of p.querySelectorAll('a.has-code')) {
    const gap = code.nextSibling;
    if (gap?.nodeType === 3 && /^\s*;\s*$/u.test(gap.data) && gap.nextSibling?.classList?.contains('has-code')) gap.data = ' ';
  }
}
const PREPRINT_LABEL = /^[TLC]\d+(?:\.\d+)?p$/u;

function decorateDependencyLabels(el, labels, resolve) {
  const paragraphs = el.matches('p') ? [el] : el.querySelectorAll('p');
  for (const paragraph of paragraphs) {
    const lead = paragraph.firstElementChild;
    if (lead?.tagName !== 'STRONG' || !DEPENDENCY_FOOTER.test(lead.textContent.trim())) continue;
    for (const link of paragraph.querySelectorAll('a.internal-link[data-href]')) {
      const target = link.getAttribute('data-href');
      const name = target.replace(/\.md$/u, '').split('/').at(-1);
      // The Abstract Object Fork invokes only this premise. Keep the
      // adjacent §2.8.3 link, as in reference-routing.cjs.
      if (name === 'Reality is Nature' && /premise 6a of\s*$/iu.test(link.previousSibling?.textContent || '')) {
        link.replaceWith(name);
        continue;
      }
      if (!Object.hasOwn(labels, name)) continue;
      // The same title can exist outside Reference. Keep the book's link and only
      // relabel it when Obsidian resolves it to the associated result card.
      if (resolve(target) !== `Reference/Results/${name}.md`) continue;
      link.textContent = shownLabel(labels[name]);
      // One hover per link (author, 2026-12-12): the box's own preview names it, so no tooltip on top.
    }
  }
}

// ---------- Report an error (author, 2026-12-12; one page, 2026-12-15) ----------
// One short question before a note is deleted, so a slip cannot lose the words (author, 2026-12-13).
// Contact, as the website's card (author, 2026-12-20): the address with Copy, and the author's own lines
// from the retired Contact page.
class ContactModal extends Modal {
  onOpen() {
    const email = 'contact@inversionofgreatness.org';
    this.titleEl.setText('Contact');
    this.contentEl.addClass('inversion-contact');
    const line = this.contentEl.createDiv({ cls: 'inversion-contact-email' });
    line.createEl('a', { text: email, href: 'mailto:' + email });
    const copy = line.createEl('button', { cls: 'clickable-icon', attr: { 'aria-label': 'Copy' } });
    setIcon(copy, 'copy');
    copy.addEventListener('click', () => { void navigator.clipboard.writeText(email).then(() => { setIcon(copy, 'check'); window.setTimeout(() => setIcon(copy, 'copy'), 1400); }); });
    this.contentEl.createEl('p', { text: 'Drop any questions, suggestions, or objections. No need for formality, credentials, or even a name. If a passage reads poorly or says something inaccurately, I\u2019d love to know.' });
    const social = this.contentEl.createEl('p');
    social.appendText('Socials are on my ');
    social.createEl('a', { text: 'linktree', href: 'https://linktr.ee/thinkmischief' });
    social.appendText('. If an account isn\u2019t there, it isn\u2019t me.');
  }
  onClose() { this.contentEl.empty(); }
}

class DeleteNoteModal extends Modal {
  constructor(app, done) { super(app); this.done = done; this.yes = false; }
  onOpen() {
    this.contentEl.createEl('p', { text: 'Delete this note?' });
    const row = this.contentEl.createDiv({ cls: 'modal-button-container' });
    const yes = row.createEl('button', { cls: 'mod-warning', text: 'Delete' });
    yes.addEventListener('click', () => { this.yes = true; this.close(); });
    row.createEl('button', { text: 'Cancel' }).addEventListener('click', () => this.close());
    window.setTimeout(() => yes.focus());
  }
  onClose() { this.contentEl.empty(); this.done(this.yes); }
}

class SendReportModal extends Modal {
  constructor(plugin, name, enabled) { super(plugin.app); this.plugin = plugin; this.name = name; this.enabled = enabled; }

  onOpen() {
    const { contentEl } = this;
    this.titleEl.setText('Send report');
    contentEl.addClass('inversion-report', 'inversion-send');
    contentEl.createEl('p', { text: 'Your email opens with the report filled in, addressed to ' + REPORT_ADDRESS + '. It is also copied, to paste if no email opens.' });
    // The name shows only while credit is ticked, and is remembered only then (author, 2026-12-24).
    const credits = contentEl.createDiv({ cls: 'inversion-send-credit' });
    const label = credits.createEl('label');
    const opt = label.createEl('input', { attr: { type: 'checkbox' } });
    label.createSpan({ text: 'Credit me on the Contributors page' });
    const name = credits.createEl('input', { cls: 'inversion-report-name', attr: { type: 'text', placeholder: 'Your name', 'aria-label': 'Your name' } });
    name.value = this.enabled ? this.name || '' : '';
    opt.checked = this.enabled;
    name.hidden = !opt.checked;
    opt.onchange = () => { name.hidden = !opt.checked; if (opt.checked) name.focus(); };
    const row = contentEl.createDiv({ cls: 'inversion-send-row' });
    const github = row.createEl('button', { text: 'Public GitHub issue' });
    const copy = row.createEl('button', { cls: 'inversion-send-copy', text: 'Copy' });
    row.createEl('button', { text: 'Cancel' }).addEventListener('click', () => this.close());
    const send = row.createEl('button', { cls: 'mod-cta', text: 'Send' });
    contentEl.createEl('p', { cls: 'inversion-send-note', text: 'GitHub opens a public issue draft. Check the report for personal details before posting. Your GitHub account will be visible.' });
    for (const [button, method] of [[send, 'email'], [copy, 'copy'], [github, 'github']]) button.addEventListener('click', async () => {
      const credit = opt.checked ? name.value.trim() : '';
      if (opt.checked && !credit) { name.focus(); return; }
      await this.plugin.saveSettings({ reportName: credit, reportCredit: opt.checked });
      const ok = await this.plugin.mailReports(credit, method);
      if (!ok) return;
      // The plugin can't see the email go, so the reader says when it has (author, 2026-12-15).
      contentEl.empty();
      this.titleEl.setText('Once it’s sent');
      contentEl.createEl('p', { text: 'Mark the report as sent, and the next one starts fresh. It stays in Sent reports.' });
      const done = contentEl.createDiv({ cls: 'modal-button-container' });
      done.createEl('button', { text: 'Keep for now' }).addEventListener('click', () => this.close());
      done.createEl('button', { cls: 'mod-cta', text: 'Mark as sent' }).addEventListener('click', async () => {
        this.close();
        await this.plugin.markReportsSent(ok).catch(error => { new Notice('The report could not be moved.'); console.error(TITLE, error); });
      });
    });
    window.setTimeout(() => send.focus(), 0);
  }

  onClose() { this.contentEl.empty(); }
}

class InversionBookReader extends Plugin {
  // Register everything at once, so panels saved in the layout always come back. The vault's
  // file list may still be loading here; anything that needs the book waits for layout-ready.
  // Panels are not detached on unload: Obsidian keeps them where the reader left them.
  onload() {
    this.setupFloatingCards();
    if (typeof addIcon === 'function') { addIcon(MARGIN_ICON, MARGIN_ICON_SVG); addIcon(BOXES_ICON, BOXES_ICON_SVG); addIcon(INDEX_ICON, INDEX_ICON_SVG); }
    // Wiki-link targets on a contents page resolve the way Obsidian resolves them.
    this.resolveWikiTarget = name => {
      const file = this.app.metadataCache.getFirstLinkpathDest(name, CONTENTS);
      return file ? file.path : '';
    };
    this.contentsLoaded = new Promise(resolve => { this.markContentsLoaded = resolve; });
    this.panelKinds = new Set(PANEL_KINDS.map(([kind]) => kind));
    // Footnote texts by page, ready before the first page draws (author, 2026-12-13).
    this.footnotes = new Map();
    this.registerView(VIEW, leaf => new SearchView(leaf, this));
    this.registerHoverLinkSource('inversion-dependencies', { display: 'Book dependencies', defaultMod: false });
    this.registerView(CONTENTS_VIEW, leaf => new ContentsView(leaf, this));
    this.registerView(NOTEBOOK_VIEW, leaf => new NotebookView(leaf, this));
    this.registerView(CYCLE_VIEW, leaf => new CycleView(leaf, this));
    this.registerView(COMPANION_VIEW, leaf => new CompanionView(leaf, this));
    this.registerView(NOTES_VIEW, leaf => new NotesPageView(leaf, this));
    this.register(() => this.closeReadingMenu());
    document.body.classList.add('inversion-book-reader');
    this.register(() => { document.body.classList.remove('inversion-book-reader'); document.body.removeAttribute('data-book-theme'); });
    for (const event of ['modify', 'create', 'delete', 'rename']) {
      this.registerEvent(this.app.vault.on(event, (file, oldPath) => {
        if (isBookFile(file.path) || (oldPath && isBookFile(oldPath))) { this.bookIndex = undefined; this.indexReady = false; this.questionPages.clear(); }
      }));
    }
    this.questionPages = new Map();
    // The Contents page gets its own layout; the class rides on each rendered block.
    // Every block is tagged English so justified text can hyphenate instead of stretching gaps.
    this.preprintLabels = this.app.vault.adapter.read(`${this.manifest.dir}/preprint-result-labels.json`)
      .then(raw => JSON.parse(raw)).catch(() => null);
    this.bookCodes = this.app.vault.adapter.read(`${this.manifest.dir}/book-codes.json`)
      .then(raw => {
        const ledger = JSON.parse(raw);
        this.dependencyIndex = dependencyIndex(ledger.dependencyTargets);
        return bookCodeMap(ledger);
      }).catch(() => null);
    // Website addresses resolve against the vault as it is indexed now.
    this.registerEvent(this.app.metadataCache.on('resolved', () => { this.slugPaths = null; }));
    this.registerEvent(this.app.metadataCache.on('changed', () => { this.slugPaths = null; }));
    this.registerMarkdownPostProcessor(async (el, ctx) => {
      if (el.closest('.inversion-float, .inversion-note-preview')) return;
      // A link whose text differs from its target gets an Obsidian tooltip naming the target; the hover
      // card already names it, so the book drops that tooltip (author, 2026-12-14).
      el.querySelectorAll('a.internal-link[aria-label]').forEach(a => a.removeAttribute('aria-label'));
      el.setAttr('lang', 'en');
      // Result links carry no tooltip: the box's preview names the result (author, 2026-12-12).
      const labels = await this.preprintLabels;
      const codes = await this.bookCodes;
      // Depends-on lines keep what the page says: names in the writing vault, codes from the export.
      if (labels) decorateDependencyLabels(el, labels, target =>
        this.app.metadataCache.getFirstLinkpathDest(target, ctx.sourcePath)?.path);
      labelBoxHeaders(el, labels, codes);
      colourCodeTable(el);
      this.previewCodeTable(el);
      this.siteAddressLinks(el);
      for (const heading of el.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
        const last = heading.lastChild;
        if (last && last.nodeType === 3 && /\s*\{#[\w-]+\}\s*$/u.test(last.textContent)) last.textContent = last.textContent.replace(/\s*\{#[\w-]+\}\s*$/u, '');
      }
      setFormulaLines(el);
      if (isBookFile(ctx.sourcePath)) {
        setQuestionLines(el);
        await this.linkQuestions(el, ctx.sourcePath);
      }
      layoutBookBoxes(el, ctx.sourcePath);
      if (REFERENCE.test(ctx.sourcePath) || isBookFile(ctx.sourcePath)) {
        await linkDefinitionDependencies(el, codes, this.app, ctx.sourcePath, this.dependencyIndex, labels);
      }
      if (codes && ctx.sourcePath === RESULTS) labelResultRows(el, codes);
      // A box card's hover pop-up is the box itself, as on the website (author, 2026-12-13): the card
      // parts are marked so the pop-up frame drops away, and the "Stated at §…" line becomes the
      // section number at the right of the box's title line.
      if (REFERENCE.test(ctx.sourcePath)) {
        showProofLinks(el, ctx.sourcePath, this);
        this.markCardPart(el, codes, ctx.sourcePath);
      }
      // On the Symbols and Glossary pages the headword is what a reader looks for: it takes the gold (author, 2026-12-13).
      if (ctx.sourcePath === SYMBOLS || ctx.sourcePath === GLOSSARY) el.addClass('inversion-headwords');
      // The boxes guide carries its own made-up boxes; no samples from the book (author, 2026-12-12).
      if (isNotablePath(ctx.sourcePath) && isPageFooter(el)) { el.addClass('inversion-page-footer'); return; }
      // A page loaded below another arrives whole, not passage by passage: each of its blocks
      // takes notes on its own, as on the page itself (author, 2026-12-12).
      if (isNotablePath(ctx.sourcePath)) {
        if (el.hasClass('inversion-continued-body')) {
          for (const block of [...el.children]) {
            if (block.matches('hr, section.footnotes')) continue;
            const wrap = createDiv({ cls: 'inversion-continued-block' });
            block.replaceWith(wrap);
            wrap.appendChild(block);
            this.decorateBlock(wrap, ctx);
          }
        } else this.decorateBlock(el, ctx);
      }
      if (CYCLE_PAGE.test(ctx.sourcePath)) void this.addCycleLink(el, ctx).catch(error => console.error(TITLE, error));
      // The Rights page reads like the Outline: numbers and each right's name in the accent colour (author, 2026-12-13).
      if (/(^|\/)(The Cogito-to-S5 Pipeline|Argument Outline|Outline|Bill of Rights)\.md$/.test(ctx.sourcePath)) {
        el.addClass('inversion-pipeline');
      }
      if (ctx.sourcePath === homePage(this.app.vault)) { window.clearTimeout(this.editionLineTimer); this.editionLineTimer = window.setTimeout(() => this.drawEditionLines(), 200); }
      if (ctx.sourcePath !== CONTENTS) return;
      el.addClass('inversion-contents');
      el.querySelectorAll('a').forEach(link => {
        const label = link.querySelector('strong') || link;
        const short = appendixLabel(label.textContent || '');
        if (short !== label.textContent) label.textContent = short;
      });
    });
    this.addCommand({ id: 'home', name: 'Open home page', callback: () => void this.openPage(homePage(this.app.vault)) });
    this.addCommand({ id: 'contents', name: 'Open table of contents', callback: () => void this.openPage(CONTENTS) });
    this.addCommand({ id: 'contents-panel', name: 'Show contents panel', callback: () => void this.app.workspace.ensureSideLeaf(CONTENTS_VIEW, 'left', { active: true }) });
    this.addCommand({ id: 'search', name: 'Search book', callback: () => void this.openSearch(true) });
    this.addCommand({ id: 'my-notes', name: 'Open notebook', callback: () => void this.openNotebook() });
    this.addCommand({ id: 'watch-the-cycle', name: 'The cycle', callback: () => void this.openCycle() });
    // The cycle has its own link in the side ribbon (author, 2026-12-12); named the cycle, for what it is (author, 2026-12-13).
    this.addRibbonIcon('orbit', 'The cycle', () => void this.openCycle());
    // Text and Theme live in the reading pane's top bar only, not the ribbon (author, 2026-12-20).
    this.addRibbonIcon('notebook-pen', 'Notebook', () => void this.ribbonNotebook());
    this.register(() => this.closeReadingMenu());
    this.app.workspace.onLayoutReady(() => void this.startReading().catch(error => console.error(TITLE, error)));
    this.app.workspace.onLayoutReady(() => this.setupDockFloors());
    this.app.workspace.onLayoutReady(() => this.setupCornerButtons());
  }

  // The book and the glass float just under the page's bar (author, 2026-12-20): the book in the reading
  // area's top left corner, the glass in its top right. Each shows only while its panel is shut, to say
  // the panel is there, and a press opens it. Not over the Notebook or a note.
  setupCornerButtons() {
    if (this.app.isMobile) return;
    const workspace = this.app.workspace;
    const corners = [
      ['left', 'book', 'Contents', workspace.leftSplit, () => this.toggleContentsPanel()],
      ['right', 'search', 'Search', workspace.rightSplit, () => this.toggleSearchPanel()],
    ].filter(([, , , side]) => side && side.containerEl).map(([name, icon, label, side, run]) => {
      const button = document.body.createEl('button', { cls: `inversion-corner is-${name}`, attr: { type: 'button', 'aria-label': label } });
      setIcon(button, icon);
      button.addEventListener('click', () => void run().then(() => follow()));
      this.register(() => button.remove());
      return { name, side, button };
    });
    const notebookShowing = () => {
      const leaf = workspace.getMostRecentLeaf ? workspace.getMostRecentLeaf(workspace.rootSplit) : null;
      const view = leaf && leaf.view;
      if (!view) return false;
      return view.getViewType() === NOTEBOOK_VIEW || Boolean(view.file && isNotebookPage(view.file.path));
    };
    const place = () => {
      const root = workspace.rootSplit && workspace.rootSplit.containerEl;
      const r = root ? root.getBoundingClientRect() : null;
      const bar = root && (root.querySelector('.workspace-leaf.mod-active .view-header') || root.querySelector('.view-header'));
      const under = bar ? bar.getBoundingClientRect().bottom : r ? r.top + 40 : 0;
      const hidden = !r || !r.width || notebookShowing();
      for (const { name, side, button } of corners) {
        const show = !hidden && side.collapsed;
        button.toggleClass('is-shown', show);
        if (!show) continue;
        button.style.top = `${Math.round(under + 12)}px`;
        // Clear of the page's scroll bar on the right.
        button.style.left = `${Math.round(name === 'left' ? r.left + 14 : r.right - 44 - 24)}px`;
      }
    };
    // Obsidian slides a panel open or shut, so the buttons follow the reading area for the slide.
    let until = 0;
    const follow = () => {
      const running = performance.now() < until;
      until = performance.now() + 450;
      if (running) return;
      const step = () => { place(); if (performance.now() < until) window.requestAnimationFrame(step); };
      window.requestAnimationFrame(step);
    };
    for (const { side } of corners) {
      const observer = new MutationObserver(follow);
      observer.observe(side.containerEl, { attributes: true, attributeFilter: ['style', 'class'] });
      this.register(() => observer.disconnect());
    }
    this.registerDomEvent(window, 'resize', follow);
    this.registerEvent(workspace.on('layout-change', follow));
    this.registerEvent(workspace.on('active-leaf-change', follow));
    this.registerEvent(workspace.on('resize', follow));
    place();
    follow();
  }

  // The book corner: opens the contents on the book, or closes them when they are showing.
  // A new note of the reader's own, opened to be written in (author, 2026-12-20).
  async newNote() {
    try { await this.openNoteFile(await this.saveOwnNote('Untitled', '')); }
    catch (error) { new Notice('The note could not be made.'); console.error(TITLE, error); }
  }

  async toggleContentsPanel() {
    const side = this.app.workspace.leftSplit;
    const showing = side && !side.collapsed && this.app.workspace.getLeavesOfType(CONTENTS_VIEW)
      .some(leaf => leaf.view && leaf.view.containerEl.getBoundingClientRect().width > 0);
    if (showing) { side.collapse(); return; }
    const leaf = await this.app.workspace.ensureSideLeaf(CONTENTS_VIEW, 'left', { active: false, reveal: true });
    if (side && side.collapsed) side.expand();
    const view = leaf && leaf.view;
    if (view && view.tab !== 'book' && typeof view.showTab === 'function') view.showTab('book', true);
  }

  async toggleSearchPanel() {
    const side = this.app.workspace.rightSplit;
    const showing = side && !side.collapsed && this.app.workspace.getLeavesOfType(VIEW)
      .some(leaf => leaf.view && leaf.view.containerEl.getBoundingClientRect().width > 0);
    if (showing) side.collapse();
    else {
      await this.openSearch(false);
      if (side && side.collapsed) side.expand();
    }
  }

  // A side panel goes no narrower than its controls need (author, 2026-12-20): it holds where they
  // would start to touch, and dragged on past that it fades and closes when let go.
  setupDockFloors() {
    if (this.app.isMobile) return;
    const SNAP = 64;
    const shown = el => el && el.getBoundingClientRect().width > 0;
    const sides = () => [this.app.workspace.leftSplit, this.app.workspace.rightSplit].filter(side => side && side.containerEl);
    const need = side => {
      const el = side.containerEl;
      const width = el.getBoundingClientRect().width;
      let floor = 0;
      for (const band of el.querySelectorAll('.inversion-toc-controls')) {
        if (!shown(band)) continue;
        const style = getComputedStyle(band);
        const kids = [...band.children].filter(shown);
        const gap = parseFloat(style.columnGap) || 0;
        const content = kids.reduce((sum, kid) => sum + kid.getBoundingClientRect().width, 0) + gap * Math.max(0, kids.length - 1) + 8;
        floor = Math.max(floor, Math.ceil(width - band.clientWidth + parseFloat(style.paddingLeft) + parseFloat(style.paddingRight) + content));
      }
      // The search box keeps room for its clear button and count, so the measure is the typing space:
      // wide enough to show the word Search.
      for (const input of el.querySelectorAll('.inversion-book-searchband input.inversion-book-query')) {
        if (!shown(input)) continue;
        const style = getComputedStyle(input);
        const typing = input.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        floor = Math.max(floor, Math.ceil(width - typing + 64));
      }
      if (side === this.app.workspace.leftSplit) floor = Math.max(floor, headFloor);
      return floor;
    };
    // The book's part headings never wrap: the contents panel holds at the widest of them on one line
    // ("Religion, Theology & Doctrine"), measured on hidden copies so the list itself never moves.
    let headFloor = 0;
    const measureHeads = () => {
      const left = this.app.workspace.leftSplit;
      if (!left || left.collapsed || !left.containerEl) return headFloor;
      const el = left.containerEl;
      const pane = [...el.querySelectorAll('.inversion-toc-pane')].find(shown);
      const parts = [...el.querySelectorAll('.inversion-toc-pane.is-book .inversion-toc-part')];
      if (!pane || !parts.length) return headFloor;
      const probe = (parts[0].closest('.inversion-toc-pane')?.parentElement || pane).createDiv({ cls: 'inversion-toc-pane is-book' });
      probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none;height:0;width:max-content;padding:0;margin:0';
      let widest = 0;
      for (const part of parts) {
        const copy = probe.createDiv({ cls: 'inversion-toc-part', text: part.textContent.trim() });
        copy.style.cssText = 'display:inline-block;white-space:nowrap;margin:0';
        widest = Math.max(widest, copy.getBoundingClientRect().width);
      }
      probe.remove();
      const style = getComputedStyle(pane);
      const content = pane.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      return Math.ceil(el.getBoundingClientRect().width - content + widest + 16);
    };
    const fit = side => {
      if (side.collapsed) return 0;
      const floor = need(side);
      const value = floor ? `${floor}px` : '';
      if (side.containerEl.style.getPropertyValue('--inversion-dock-min') !== value) side.containerEl.style.setProperty('--inversion-dock-min', value);
      return floor;
    };
    this.fitDocks = () => { headFloor = measureHeads(); sides().forEach(fit); };
    for (const side of sides()) {
      const el = side.containerEl;
      // Only a drag of the panel's own edge can close it: opening the panel restores its last width,
      // which may sit under the floor, and that must never read as a drag (author, 2026-12-20).
      let dragging = false;
      let closing = false;
      const observer = new MutationObserver(() => {
        const floor = fit(side);
        closing = dragging && !side.collapsed && !!floor && parseFloat(el.style.width) < floor - SNAP;
        el.toggleClass('inversion-dock-closing', closing);
      });
      observer.observe(el, { attributes: true, attributeFilter: ['style'] });
      this.register(() => observer.disconnect());
      this.registerDomEvent(window, 'pointerdown', event => {
        const handle = event.target instanceof Element ? event.target.closest('.workspace-leaf-resize-handle') : null;
        dragging = !!handle && el.contains(handle) && !side.collapsed;
      }, { capture: true });
      // Obsidian ends its own drag, so the release is caught on the window before anything else sees
      // it; a pointer that moves with no button held counts as a release that was missed.
      const release = () => {
        if (!dragging) return;
        dragging = false;
        el.removeClass('inversion-dock-closing');
        if (!closing) return;
        closing = false;
        side.collapse();
      };
      for (const type of ['pointerup', 'mouseup']) this.registerDomEvent(window, type, release, { capture: true });
      this.registerDomEvent(window, 'pointermove', event => { if (dragging && event.buttons === 0) release(); }, { capture: true });
    }
    this.registerEvent(this.app.workspace.on('layout-change', () => window.setTimeout(this.fitDocks, 50)));
    this.registerEvent(this.app.workspace.on('resize', () => this.fitDocks()));
    window.setTimeout(this.fitDocks, 300);
  }


  // References belong to the workspace, independent of the section list.
  setupFloatingCards() {
    this.floatingCards = new Map();
    this.footnoteHosts = new WeakMap();
    this.register(() => {
      this.dismissFootnote();
      window.clearTimeout(this.pendingCard);
      for (const entry of this.floatingCards.values()) entry.close();
    });
    this.registerDomEvent(window, 'resize', () => {
      this.dismissFootnote();
      for (const { place } of this.floatingCards.values()) place();
    });
    this.registerDomEvent(document, 'keydown', event => {
      if (event.key !== 'Escape') return;
      window.clearTimeout(this.pendingCard);
      if (this.notePreview) this.dismissFootnote();
      else if (this.previewCard) this.previewCard.close();
      else this.floatingCards.get(event.target.closest?.('.inversion-float')?.dataset.cardKey)?.close();
    }, { capture: true });
    this.registerDomEvent(document, 'pointerdown', event => {
      if (!event.target.closest('.inversion-note-preview')) this.dismissFootnote();
    }, { capture: true });
    const over = event => {
      const sup = event.target.closest?.('sup.footnote-ref, sup[data-footnote-id]');
      const host = this.footnoteHosts.get(sup);
      if (host) {
        event.stopPropagation();
        this.previewFootnote(sup, host);
        return;
      }
      const a = event.target.closest?.('a.internal-link');
      if (!a || !a.closest('.markdown-reading-view, .inversion-float, .inversion-note-preview, .inversion-footnote-text, .inversion-card-part, .inversion-margin-note')) return;
      // A section number is a destination, never a full-page preview.
      if (/^§/u.test(a.textContent.trim()) || /#\d+(?:\.\d+)+\b/u.test(a.dataset.href || '')) {
        event.stopPropagation();
      } else if (a.closest('.inversion-float, .inversion-note-preview')) {
        event.stopPropagation();
        if (event.type === 'mouseover' && !a.contains(event.relatedTarget)) {
          const owner = a.closest('[data-path]');
          this.app.workspace.trigger('hover-link', { event, source: 'inversion-dependencies',
            hoverParent: owner, targetEl: a, linktext: a.dataset.href, sourcePath: owner.dataset.path });
        }
      }
    };
    for (const type of ['mouseover', 'pointerover', 'mouseenter', 'pointerenter']) {
      this.registerDomEvent(document, type, over, { capture: true });
    }
    this.registerDomEvent(document, 'click', event => {
      if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const a = event.target.closest?.('a.internal-link[data-href]');
      if (!a) return;
      const owner = a.closest('.inversion-float, .inversion-note-preview');
      if (!owner && !a.closest('.inversion-card-footer, .inversion-card-part, .inversion-dep-link, .callout-content')) return;
      const source = owner?.dataset.path || this.leafOf(a)?.view?.file?.path || '';
      const href = a.dataset.href;
      const file = this.app.metadataCache.getFirstLinkpathDest(href.split('#')[0], source);
      if (!file) return;
      const ref = REFERENCE.test(file.path) && !/^§/u.test(a.textContent.trim());
      if (!ref && !owner) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (ref) void this.openFloatingPath(file.path, a);
      else void this.openIn(isReferencePath(file.path), file, href, source);
    }, { capture: true });
  }

  questionsOn(path) {
    if (!this.questionPages.has(path)) {
      const file = this.app.vault.getAbstractFileByPath(path);
      this.questionPages.set(path, file instanceof TFile
        ? this.app.vault.cachedRead(file).then(questionPassages).catch(() => new Map()) : Promise.resolve(new Map()));
    }
    return this.questionPages.get(path);
  }

  // "Q6" opens question 6 in a card beside the page: the question, the passage that answers it, and the
  // arrow to its place in the book (author, 2026-12-22). One that names no question stays plain text.
  async linkQuestions(el, sourcePath) {
    if (!/\bQ\d+\b/u.test(el.textContent)) return;
    const walker = el.ownerDocument.createTreeWalker(el, 4);
    const nodes = [];
    while (walker.nextNode()) if (/\bQ\d+\b/u.test(walker.currentNode.textContent) && !walker.currentNode.parentElement.closest('a, button, code, .math, .inversion-question')) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const link = node.previousSibling;
      const section = link?.nodeType === 1 && link.matches('a.internal-link') && /^§/u.test(link.textContent.trim()) ? link : null;
      const target = section && this.app.metadataCache.getFirstLinkpathDest((section.dataset.href || '').split('#')[0], sourcePath)?.path;
      let rest = node, from = 0;
      for (const mention of questionMentions(node.textContent, Boolean(section))) {
        const path = mention.linked ? target : sourcePath;
        const entry = path && (await this.questionsOn(path)).get(mention.number);
        if (!entry || !rest.parentNode) continue;
        const word = rest.splitText(mention.at - from);
        rest = word.splitText(mention.text.length);
        from = mention.at + mention.text.length;
        const ref = el.ownerDocument.createElement('a');
        ref.className = 'inversion-question-ref';
        ref.setAttribute('role', 'button');
        word.replaceWith(ref);
        ref.appendChild(word);
        this.bindQuestion(ref, path, entry);
      }
    }
  }

  bindQuestion(ref, path, entry) {
    const section = '§' + (path.split('/').pop().match(/^[\d.]*\d/u) || [''])[0];
    const hit = { kind: 'question', path, line: entry.line, section, label: entry.question, code: section + ', Q' + entry.number };
    this.bindCardRow(ref, hit, async (body, component) => {
      await MarkdownRenderer.render(this.app, tidyCitations(entry.answer), body, path, component);
      if (body.isConnected) await this.linkQuestions(body, path);
    });
  }

  async openFloatingPath(path, origin) {
    const hit = (await this.index()).find(b => b.kind === 'reference' && b.path === path);
    if (hit) this.openFloatingCard(hit, origin);
    else void this.openPage(path);
  }

  // How to Read's code table (author, 2026-12-20: in place of a Boxes page): pointing at a row shows that
  // kind of box itself just above the row, so the row's words stay in sight; a tap shows it on a phone.
  // The box is the Boxes page's own example, set as the book sets it, with a sample code (LEM 1), so its
  // Depends on and Feeds into lines show how the examples lean on one another.
  previewCodeTable(el) {
    for (const row of el.querySelectorAll('tr')) {
      const cell = row.querySelector('.inversion-code-cell');
      const entry = cell && CODE_KEY.find(([code]) => code === cell.textContent.trim());
      if (!entry || row.hasClass('inversion-code-row')) continue;
      row.addClass('inversion-code-row');
      let timer = 0, x = 0;
      const show = () => void this.showBoxPop(row, entry[0], entry[1], x);
      row.addEventListener('pointermove', event => { x = event.clientX; });
      row.addEventListener('pointerenter', event => {
        if (event.pointerType === 'touch') return;
        x = event.clientX;
        window.clearTimeout(timer);
        timer = window.setTimeout(show, 120);
      });
      row.addEventListener('pointerleave', () => { window.clearTimeout(timer); this.hideBoxPop(row); });
      row.addEventListener('click', event => {
        x = event.clientX; if (this.boxPop?.row === row) this.hideBoxPop(row); else show(); });
    }
  }

  hideBoxPop(row = null) {
    const pop = this.boxPop;
    if (!pop || (row && pop.row !== row)) return;
    pop.el.remove();
    window.removeEventListener('scroll', pop.away, true);
    this.boxPop = null;
  }

  async showBoxPop(row, code, type, x = 0) {
    this.hideBoxPop();
    const el = document.body.createDiv({ cls: 'inversion-box-pop' });
    const away = () => this.hideBoxPop();
    const pop = this.boxPop = { el, row, away };
    window.addEventListener('scroll', away, true);
    await this.renderBoxSample(el, code, type);
    if (this.boxPop !== pop || !row.isConnected) { el.remove(); return; }
    // A loose card at the pointer, not the table's width (author, 2026-12-20).
    const r = row.getBoundingClientRect();
    el.style.width = Math.min(420, window.innerWidth - 16) + 'px';
    const middle = x || r.left + r.width / 2;
    el.style.left = Math.max(8, Math.min(middle - el.offsetWidth / 2, window.innerWidth - el.offsetWidth - 8)) + 'px';
    const above = r.top - el.offsetHeight - 6;
    el.style.top = (above > 70 ? above : r.bottom + 6) + 'px';
    el.addClass('is-shown');
  }

  // A website address in a page ([Chapter 1](/groundwork)) opens the same page in the vault, not a new
  // empty note named after the address (2026-12-21). Pages answer to their slug; front and back matter
  // also to their file name, as the site's addresses use it (/introduction).
  siteSlugPath(slug) {
    if (!this.slugPaths) {
      const map = new Map();
      const files = this.app.vault.getMarkdownFiles().filter(file => !READERS_OWN.test(file.path) && !/^Workbench\//u.test(file.path));
      for (const file of files) {
        const own = this.app.metadataCache.getFileCache(file)?.frontmatter?.slug;
        if (own && !map.has(String(own))) map.set(String(own), file.path);
      }
      for (const file of files) {
        if (!/^(0\. Front Matter|15\. Back Matter)\//u.test(file.path)) continue;
        const name = file.basename.toLowerCase().replace(/[^a-z0-9]+/gu, '-').replace(/^-|-$/gu, '');
        if (!map.has(name)) map.set(name, file.path);
      }
      this.slugPaths = map;
    }
    return this.slugPaths.get(slug) || null;
  }

  siteAddressLinks(el) {
    for (const a of el.querySelectorAll('a.internal-link[data-href^="/"]')) {
      const m = /^\/([a-z0-9-]+)\/?(?:#.*)?$/u.exec(a.dataset.href || '');
      const path = m && this.siteSlugPath(m[1]);
      if (!path) continue;
      const target = path.replace(/\.md$/u, '');
      a.dataset.href = target;
      a.setAttribute('href', target);
      a.removeClass('is-unresolved');
    }
  }

  boxGuidePath() {
    for (const file of [BOX_GUIDE, 'Reading the Boxes.md']) {
      for (const path of [this.authorWriting ? `Site/${file}` : file, file]) {
        if (this.app.vault.getAbstractFileByPath(path) instanceof TFile) return path;
      }
    }
    return null;
  }

  // The example box of one kind, as the Boxes page sets it: its callout, every quoted line of it.
  // The book's first box of each kind, in book order (Chapters 1 to 12), found once and kept.
  async firstBoxes() {
    if (this.firstBoxCache) return this.firstBoxCache;
    const chapter = path => { const n = /^(\d+)\. [^/]+\//u.exec(path); return n && Number(n[1]) >= 1 && Number(n[1]) <= 12; };
    const files = this.app.vault.getMarkdownFiles().filter(file => chapter(file.path))
      .sort((x, y) => x.path.localeCompare(y.path, undefined, { numeric: true }));
    const found = {};
    const wanted = new Set(CODE_KEY.map(entry => entry[1]));
    for (const file of files) {
      const lines = (await this.app.vault.cachedRead(file)).split(/\r?\n/u);
      for (let i = 0; i < lines.length; i++) {
        const kind = (/^>\s*\[!([a-z]+)\]/u.exec(lines[i]) || [])[1];
        if (!kind || !wanted.has(kind) || found[kind]?.plain) continue;
        let end = i + 1;
        while (end < lines.length && /^>/u.test(lines[end])) end++;
        // The first box labelled plainly by its kind; a one-off label (Simplified Preview, Conditional
        // Diagnostic) only if the kind has no plain one. Arguments are labelled by name, never plainly.
        const label = ((lines[i + 1] || '').match(/·\s*\*([^*]+)\*\s*$/u) || [])[1] || '';
        const plain = label.trim().toLowerCase() === kind || (kind === 'argument' && !/preview/iu.test(label));
        if (!found[kind] || plain) found[kind] = { path: file.path, text: lines.slice(i, end).join('\n'), plain };
      }
      if (Object.values(found).filter(entry => entry.plain).length === wanted.size) break;
    }
    return (this.firstBoxCache = found);
  }

  // A real box from the book, cut down to its frame (author, 2026-12-20): the title line with its code,
  // the first lines of what it says, fading out, and its Depends on and Feeds into lines. Nothing written for it.
  async renderBoxSample(body, code, type) {
    const sample = (await this.firstBoxes())[type];
    if (!sample) return;
    await MarkdownRenderer.render(this.app, sample.text, body, sample.path, this);
    const box = body.querySelector('.callout');
    if (!box) return;
    const name = box.querySelector('.callout-content > p > strong');
    if (name && !name.parentElement.querySelector('.inversion-box-meta')) keepHeaderMeta(name);
    layoutResultBox(box, false);
    const content = box.querySelector(':scope > .callout-content');
    if (!content) return;
    const parts = [...content.children];
    const foot = part => part.classList.contains('inversion-card-footer') || /^(Depends on|Feeds into|Dependency routes)\b/u.test(part.textContent.trim());
    const middle = parts.slice(1).filter(part => !foot(part));
    parts.slice(1).filter(foot).forEach(part => part.addClass('inversion-box-pop-foot'));
    if (!middle.length) return;
    const wrap = createDiv({ cls: 'inversion-box-pop-body' });
    middle[0].before(wrap);
    middle.forEach(part => wrap.appendChild(part));
    if (wrap.scrollHeight > wrap.clientHeight + 2) wrap.addClass('is-cut');
  }

  bindCardRow(row, hit, render) {
    const embedded = event => event.target.closest('a,button') && event.target.closest('a,button') !== row;
    row.setAttr('aria-haspopup', 'dialog');
    if (row.tagName !== 'BUTTON') {
      row.tabIndex = 0;
      row.addEventListener('keydown', e => {
        if (e.target === row && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); row.click(); }
      });
    }
    row.addEventListener('pointerenter', e => {
      if (e.pointerType === 'touch' || e.buttons || embedded(e)) return;
      window.clearTimeout(this.pendingCard);
      if (this.previewCard?.origin === row) {
        window.clearTimeout(this.previewCard.timer);
        return;
      }
      this.pendingCard = window.setTimeout(() => {
        if (row.isConnected) this.openFloatingCard(hit, row, true, render);
      }, 260);
    });
    row.addEventListener('pointerleave', () => {
      window.clearTimeout(this.pendingCard);
      if (this.previewCard?.origin === row) this.previewCard.defer();
    });
    row.addEventListener('click', e => {
      if (!embedded(e) && !(row.contains(window.getSelection()?.anchorNode) && window.getSelection()?.toString())) {
        this.openFloatingCard(hit, row, false, render);
      }
    });
  }

  // A note popped out of the margin (author, 2026-12-20): a card like the definitions', that stays while
  // the page scrolls, moves and sizes like them, and writes as it is typed, so closing it loses nothing.
  // Its arrow opens the whole note in the Notebook.
  openNoteCard(note) {
    if (!note || !note.path) return;
    const title = (note.path.split('/').pop() || '').replace(/\.md$/u, '').replace(STAMPED_NOTE, '').replace(/^[^·]+ · /u, '');
    const hit = { kind: 'note', path: note.path, line: 0, label: title || 'Note' };
    const key = JSON.stringify([hit.kind, hit.path, hit.line, hit.label]);
    let current = (this.notes && this.notes.get(note.path)) || note;
    let area = null;
    let timer = 0;
    const save = async () => {
      window.clearTimeout(timer);
      if (!area) return;
      const text = area.value.trim();
      if (text === (current.text || '').trim()) return;
      const file = this.app.vault.getAbstractFileByPath(current.path);
      if (!(file instanceof TFile)) return;
      current = { ...current, text };
      try {
        await this.app.vault.modify(file, current.page ? noteFile(current) : text);
        if (this.notes && current.page) this.notes.set(current.path, current);
      } catch (error) { new Notice('The note could not be saved.'); console.error(TITLE, error); }
    };
    const had = this.floatingCards.has(key);
    this.openFloatingCard(hit, null, false, body => {
      if (current.mark) body.createDiv({ cls: 'inversion-note-card-quote', text: `“${current.mark}”` });
      area = body.createEl('textarea', { cls: 'inversion-note-card-input', attr: { placeholder: 'Your note', 'aria-label': 'Note' } });
      area.value = current.text || '';
      area.addEventListener('input', () => { window.clearTimeout(timer); timer = window.setTimeout(() => void save(), 500); });
      area.addEventListener('blur', () => void save());
      window.setTimeout(() => { if (!area.isConnected) return; area.focus(); area.setSelectionRange(area.value.length, area.value.length); }, 60);
    });
    const entry = this.floatingCards.get(key);
    if (!entry || had) return;
    // However the card closes (its x, Escape), the last words are kept.
    const gone = new MutationObserver(() => { if (!entry.layer.isConnected) { gone.disconnect(); void save(); } });
    gone.observe(document.body, { childList: true });
    entry.layer.addClass('is-note-card');
    entry.layer.style.setProperty('--float-tone', 'var(--book-accent)');
    const go = entry.layer.querySelector('.inversion-float-source');
    if (go) {
      const fresh = go.cloneNode(true);
      go.replaceWith(fresh);
      fresh.setAttribute('aria-label', 'Open');
      fresh.addEventListener('click', () => void save().then(() => this.openNoteFile(current.path)));
    }
  }

  openFloatingCard(hit, origin, preview = false, render = null) {
    window.clearTimeout(this.pendingCard);
    // Many terms share a single glossary, index or symbols file.
    const key = hit.kind === 'reference' ? hit.path : JSON.stringify([hit.kind, hit.path, hit.line, hit.label]);
    const prior = this.floatingCards.get(key);
    if (this.previewCard && this.previewCard !== prior) this.previewCard.close();
    if (prior) {
      window.clearTimeout(prior.timer);
      if (!preview) { prior.keep(); prior.handle.focus({ preventScroll: true }); }
      return;
    }
    const layer = document.body.createDiv({ cls: 'inversion-float', attr: {
      role: 'dialog', 'aria-label': hit.label, 'data-path': hit.path, 'data-card-key': key
    } });
    const component = new Component();
    this.addChild(component);
    // A Glossary or Symbol card needs no "Glossary"/"Symbol" label: its look says what it is (author, 2026-12-18).
    const code = hit.kind === 'reference'
      ? shownLabel(hit.preprintLabel) || hit.bookCode || RESULT_SHORT[resultType(hit)] || sourceLabel(hit)
      : hit.kind === 'glossary' || hit.kind === 'symbol' ? '' : hit.kind === 'question' ? hit.code
      : hit.kind === 'footnote' ? 'Footnote ' + hit.number : sourceLabel(hit);
    layer.style.setProperty('--float-tone', 'var(--box-' + boxTone(hit) + ', var(--box-neutral))');
    // A window's top bar, solid in the card's colour, holds move, the section link, pin and close.
    // The code (THM 2) stays in front of the claim on the row beneath it (author, 2026-12-18).
    const bar = layer.createDiv({ cls: 'inversion-float-bar' });
    const handle = bar.createDiv({ cls: 'inversion-float-handle', attr: {
      tabindex: '0', 'aria-label': 'Move with arrow keys. Shift and left or right arrow resize. Double-click to reset width.', role: 'group'
    } });
    // The code and name sit in the bar itself, like a window's title (author, 2026-12-19: trial).
    const titleRow = handle.createDiv({ cls: 'inversion-float-title is-in-bar' });
    if (code) {
      const chip = titleRow.createSpan({ cls: 'inversion-float-code', text: code });
      if (hit.preprintLabel || hit.bookCode) {
        chip.title = 'Copy result';
        chip.addClass('is-copy-chip');
        chip.addEventListener('pointerdown', event => event.stopPropagation());
        chip.addEventListener('click', () => {
          const statement = (hit.full || hit.snippet || '').trim();
          void navigator.clipboard.writeText(code + ' ' + hit.label + (statement ? ': ' + statement : '')).then(() => new Notice('Copied'));
        });
      }
    }
    // A footnote says its number once, then its page (author, 2026-12-23).
    const title = hit.kind === 'footnote' ? hit.label.split(' · ').slice(1).join(' · ') : hit.label;
    const name = titleRow.createSpan({ cls: 'inversion-float-name', text: title.split(' · ')[0] });
    if (title.includes(' · ')) {
      name.addClass('inversion-proof-title');
      name.createEl('em', { text: title.split(' · ').slice(1).join(' · ') });
    }
    const dismiss = bar.createEl('button', { attr: { type: 'button', 'aria-label': 'Close card' } });
    setIcon(dismiss, 'x');
    const scroll = layer.createDiv({ cls: 'inversion-float-scroll', attr: { tabindex: '0' } });
    const body = scroll.createDiv({ cls: 'inversion-float-content' });
    const footer = scroll.createDiv({ cls: 'inversion-float-footer' });
    this.referenceActions(bar, footer, hit, code);
    bar.appendChild(dismiss);
    const bounds = origin?.getBoundingClientRect();
    const offset = (this.floatingCards.size % 7) * 28;
    if (preview && bounds && bounds.left < layer.offsetWidth + 22) {
      layer.style.width = Math.max(310, bounds.left - 22) + 'px';
      if (bounds.left < 332) layer.style.pointerEvents = 'none';
    }
    let x = (bounds && bounds.left > innerWidth * .6 ? bounds.left : innerWidth - 16) - layer.offsetWidth - 16 - offset;
    let y = preview && bounds ? bounds.top - 12 : 80 + offset;
    const place = (left = x, top = y) => {
      x = Math.max(6, Math.min(left, innerWidth - layer.offsetWidth - 6));
      y = Math.max(6, Math.min(top, innerHeight - layer.offsetHeight - 6));
      layer.style.left = x + 'px';
      layer.style.top = y + 'px';
    };
    const raise = () => {
      for (const entry of this.floatingCards.values()) entry.layer.classList.toggle('is-front', entry.layer === layer);
    };
    const close = () => {
      const returnFocus = layer.contains(document.activeElement);
      window.clearTimeout(entry.timer);
      if (this.previewCard === entry) this.previewCard = null;
      this.floatingCards.delete(key);
      this.removeChild(component);
      layer.remove();
      if (returnFocus && origin?.isConnected) origin.focus({ preventScroll: true });
    };
    const entry = { layer, handle, place, raise, close, origin,
      keep: () => {
        entry.watcher?.disconnect();
        window.clearTimeout(entry.timer);
        if (this.previewCard === entry) this.previewCard = null;
        layer.style.removeProperty('pointer-events');
        layer.classList.remove('is-preview');
        raise();
      },
      defer: () => {
        window.clearTimeout(entry.timer);
        entry.timer = window.setTimeout(() => {
          if (this.previewCard === entry) close();
        }, 200);
      }
    };
    this.floatingCards.set(key, entry);
    if (preview) {
      this.previewCard = entry;
      layer.addClass('is-preview');
      // The section panel can replace a row without firing pointerleave.
      const watcher = new MutationObserver(() => {
        if (this.previewCard === entry && !origin.isConnected) close();
      });
      watcher.observe(origin.closest('.inversion-book-results') || origin.parentElement, { childList: true, subtree: true });
      component.register(() => watcher.disconnect());
      entry.watcher = watcher;
      layer.addEventListener('pointerenter', () => window.clearTimeout(entry.timer));
      layer.addEventListener('pointerleave', () => { if (this.previewCard === entry) entry.defer(); });
    }
    layer.addEventListener('pointerdown', entry.keep, true);
    layer.addEventListener('focusin', entry.keep);
    dismiss.addEventListener('click', close);
    let drag;
    handle.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      drag = [event.clientX - x, event.clientY - y];
      handle.setPointerCapture(event.pointerId);
    });
    handle.addEventListener('pointermove', event => {
      if (drag && handle.hasPointerCapture(event.pointerId)) place(event.clientX - drag[0], event.clientY - drag[1]);
    });
    handle.addEventListener('pointerup', () => {
      if (!drag) return;
      const horizontal = [6, innerWidth - layer.offsetWidth - 6];
      const vertical = [6, innerHeight - layer.offsetHeight - 6];
      for (const other of this.floatingCards.values()) {
        if (other.layer === layer) continue;
        const r = other.layer.getBoundingClientRect();
        horizontal.push(r.left, r.right + 8, r.left - layer.offsetWidth - 8);
        vertical.push(r.top, r.bottom + 8, r.top - layer.offsetHeight - 8);
      }
      const snap = (value, stops) => stops.find(stop => Math.abs(value - stop) < 7) ?? value;
      place(snap(x, horizontal), snap(y, vertical));
    });
    handle.addEventListener('lostpointercapture', () => { drag = null; });
    const resize = (width, left = x) => {
      layer.style.width = Math.min(innerWidth - 12, Math.max(310, width)) + 'px';
      place(left, y);
    };
    const resetWidth = () => {
      layer.style.removeProperty('width');
      place();
    };
    handle.addEventListener('dblclick', resetWidth);
    for (const side of ['left', 'right']) {
      const edge = layer.createDiv({ cls: 'inversion-float-edge is-' + side });
      let start;
      edge.addEventListener('pointerdown', event => {
        if (event.button !== 0) return;
        event.preventDefault();
        start = { cursor: event.clientX, left: x, width: layer.offsetWidth };
        edge.setPointerCapture(event.pointerId);
      });
      edge.addEventListener('pointermove', event => {
        if (!start || !edge.hasPointerCapture(event.pointerId)) return;
        const dx = event.clientX - start.cursor;
        if (side === 'left') {
          const right = start.left + start.width;
          const left = Math.max(6, Math.min(start.left + dx, right - 310));
          resize(right - left, left);
        } else resize(Math.min(start.width + dx, innerWidth - 6 - start.left), start.left);
      });
      edge.addEventListener('lostpointercapture', () => { start = null; });
      edge.addEventListener('dblclick', resetWidth);
    }
    // The corner grip sizes the card both ways, as a window's does (author, 2026-12-18).
    const grip = layer.createDiv({ cls: 'inversion-float-grip', attr: { 'aria-hidden': 'true' } });
    let corner;
    grip.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      event.preventDefault();
      corner = { x: event.clientX, y: event.clientY, width: layer.offsetWidth, height: layer.offsetHeight };
      grip.setPointerCapture(event.pointerId);
    });
    grip.addEventListener('pointermove', event => {
      if (!corner || !grip.hasPointerCapture(event.pointerId)) return;
      layer.style.width = Math.min(innerWidth - 6 - x, Math.max(310, corner.width + event.clientX - corner.x)) + 'px';
      layer.style.height = Math.min(innerHeight - 6 - y, Math.max(140, corner.height + event.clientY - corner.y)) + 'px';
      layer.style.maxHeight = 'none';
    });
    grip.addEventListener('lostpointercapture', () => { corner = null; });
    grip.addEventListener('dblclick', () => {
      for (const prop of ['width', 'height', 'max-height']) layer.style.removeProperty(prop);
      place();
    });
    handle.addEventListener('keydown', event => {
      const delta = { ArrowLeft: [-1,0], ArrowRight: [1,0], ArrowDown: [0,1], ArrowUp: [0,-1] }[event.key];
      if (!delta) return;
      event.preventDefault();
      if (event.shiftKey && delta[0]) {
        resize(layer.offsetWidth + delta[0] * 24);
        return;
      }
      place(x + delta[0] * 16, y + delta[1] * 16);
    });
    const size = new ResizeObserver(() => place());
    size.observe(layer);
    component.register(() => size.disconnect());
    place();
    if (!preview) { raise(); handle.focus({ preventScroll: true }); }
    if (hit.kind !== 'reference') {
      // The source link sits in the top bar on every card (author, 2026-12-18).
      // An arrow alone, the close button's size and shape (author, 2026-12-20).
      const go = createEl('button', { cls: 'inversion-float-source', attr: { type: 'button', 'aria-label': 'Open ' + sourceLabel(hit), title: 'Open' } });
      setIcon(go, 'arrow-up-right');
      go.addEventListener('click', () => void this.openPage(hit.path, hit.line || 0));
      bar.insertBefore(go, dismiss);
      if (hit.kind === 'bibliography') {
        // As the other cards: the entry as the book sets it, then Copy and its source link (author, 2026-12-18).
        footer.addClass('is-bibliography');
        const copy = footer.createEl('button', { cls: 'inversion-result-action is-go', text: 'Copy', attr: { type: 'button', 'aria-label': 'Copy' } });
        setIcon(copy.createSpan(), 'copy');
        copy.addEventListener('click', () => void navigator.clipboard.writeText((hit.full || '').trim()).then(() => new Notice('Copied')));
        if (hit.link) {
          const link = footer.createEl('a', { cls: 'inversion-result-action is-go', text: /doi\.org\//iu.test(hit.link) ? 'DOI' : 'Source',
            href: hit.link, attr: { target: '_blank', rel: 'noopener', 'aria-label': hit.link } });
          setIcon(link.createSpan(), 'external-link');
        }
      }
      if (render) void render(body, component);
      else if (hit.kind === 'bibliography' && hit.raw) void MarkdownRenderer.render(this.app, hit.raw, body, hit.path, component);
      else if (hit.kind === 'footnote') void MarkdownRenderer.render(this.app, tidyCitations(hit.raw || hit.full || hit.snippet || ''), body, hit.path, component);
      else body.textContent = hit.full || hit.snippet || '';
      if (hit.kind === 'index' && !hit.places?.length && !hit.seeAlso?.length) body.textContent = hit.snippet || '';
      if (hit.kind === 'glossary') {
        splitEstablished(body);
        // A rendered entry fills in after a moment.
        window.setTimeout(() => splitEstablished(body), 300);
      }
      return;
    }
    const file = this.app.vault.getAbstractFileByPath(hit.path);
    const fallback = () => { body.textContent = hit.full || hit.snippet || hit.label; };
    if (!file) { fallback(); return; }
    void this.app.vault.cachedRead(file).then(async raw => {
      if (!layer.isConnected) return;
      const lines = raw.split(/^Stated at /mu)[0].split(/\r?\n/u);
      const start = lines.findIndex(line => /^>\s*\[!/u.test(line));
      const content = start < 0 ? '' : lines.slice(start + 2).map(line => line.replace(/^>\s?/u, '')).join('\n').trim();
      if (!content) fallback();
      else {
        await MarkdownRenderer.render(this.app, tidyCitations(content), body, hit.path, component);
        if (!layer.isConnected) return;
        const labels = await this.preprintLabels;
        const codes = await this.bookCodes;
        if (labels) decorateDependencyLabels(body, labels, target =>
          this.app.metadataCache.getFirstLinkpathDest(target, hit.path)?.path);
        await linkDefinitionDependencies(body, codes, this.app, hit.path, this.dependencyIndex, labels);
        setFormulaLines(body);
        // The same footer as the page box: from the first Depends on, or the closing run of labelled lines.
        const parts = [...body.children], from = footerStart(parts);
        if (from > 0) for (const part of parts.slice(from)) part.classList.add('inversion-card-footer');
        for (const p of body.querySelectorAll('p')) {
          if (DEPENDENCY_FOOTER.test(p.firstElementChild?.textContent.trim() || '')) dropCodedSections(p);
        }
      }
      const node = this.graph?.lookup(hit.label);
      if (node) footer.prepend(this.addDependencies(footer, node, content));
    }).catch(error => { fallback(); console.error(TITLE, error); });
  }

  dismissFootnote() {
    const tip = this.notePreview;
    if (!tip) return;
    this.notePreview = null;
    window.clearTimeout(tip.timer);
    this.removeChild(tip.component);
    tip.el.remove();
  }

  // Hovering a highlight shows its note, in the card a footnote hover uses (author, 2026-12-12). A short wait,
  // since a highlight can be a whole sentence under a passing pointer; one highlight's pieces share the card.
  hoverNote(mark, note) {
    let wait;
    const host = { path: note.path || '' };
    mark.addEventListener('mouseenter', event => {
      window.clearTimeout(wait);
      if (event.buttons) return;
      if (this.notePreview?.path === host.path) { window.clearTimeout(this.notePreview.timer); return; }
      wait = window.setTimeout(() => {
        const live = (this.notes && this.notes.get(note.path)) || note;
        if (!live.text || !mark.isConnected || this.selectionBar?.isConnected) return;
        this.previewFootnote(mark, { ...host, text: live.text });
      }, 200);
    });
    mark.addEventListener('mouseleave', () => {
      window.clearTimeout(wait);
      if (this.notePreview?.path === host.path) this.notePreview.leave();
    });
    mark.addEventListener('mousedown', () => window.clearTimeout(wait));
  }

  previewFootnote(sup, host) {
    if (this.notePreview?.sup === sup) { window.clearTimeout(this.notePreview.timer); return; }
    this.dismissFootnote();
    const component = new Component();
    this.addChild(component);
    const el = document.body.createDiv({ cls: 'inversion-note-preview', attr: { 'data-path': host.path, role: 'note' } });
    const tip = this.notePreview = { el, component, sup, path: host.n ? null : host.path };
    const leave = () => { window.clearTimeout(tip.timer); tip.timer = window.setTimeout(() => {
      if (this.notePreview === tip && !el.matches(':hover') && !sup.matches(':hover')) this.dismissFootnote();
    }, 180); };
    tip.leave = leave;
    component.registerDomEvent(sup, 'mouseleave', leave);
    component.registerDomEvent(el, 'mouseleave', leave);
    component.registerDomEvent(el, 'mouseenter', () => window.clearTimeout(tip.timer));
    const place = () => {
      if (!sup.isConnected) { this.dismissFootnote(); return; }
      const r = sup.getBoundingClientRect();
      const above = r.top - el.offsetHeight - 6;
      const top = r.bottom + 6 + el.offsetHeight < innerHeight ? r.bottom + 6 : above;
      el.style.left = Math.max(6, Math.min(r.left - 12, innerWidth - el.offsetWidth - 6)) + 'px';
      el.style.top = Math.max(6, Math.min(top, innerHeight - el.offsetHeight - 6)) + 'px';
    };
    const size = new ResizeObserver(place);
    size.observe(el);
    component.register(() => size.disconnect());
    component.registerDomEvent(document, 'scroll', event => {
      if (!el.contains(event.target)) this.dismissFootnote();
    }, { capture: true });
    if (host.n) el.createSpan({ cls: 'inversion-float-code', text: '[' + host.n + ']' });
    const body = el.createDiv();
    void MarkdownRenderer.render(this.app, host.n ? tidyCitations(host.text) : host.text, body, host.path, component);
    place();
  }

  referenceActions(card, footer, hit, code) {
    // Go to (author, 2026-12-14): the box itself in the book, read from the card's "Stated at" line.
    if (hit.kind === 'reference' && hit.path) {
      // An arrow alone, as on every other card; the section number shows on hover (author, 2026-12-21).
      const go = card.createEl('button', { cls: 'inversion-float-source', attr: { type: 'button', 'aria-label': 'Open ' + (hit.cardSection || 'source passage') } });
      setIcon(go, 'arrow-up-right');
      go.addEventListener('click', async event => {
        event.stopPropagation();
        const file = this.app.vault.getAbstractFileByPath(hit.path);
        const raw = file instanceof TFile ? await this.app.vault.cachedRead(file) : '';
        const stated = raw.match(/^Stated at \[[^\]]*\]\(([^)#]+)(?:#([^)]*))?\)/mu);
        if (!stated) { void this.openPage(hit.path, hit.line || 0); return; }
        const parts = hit.path.split('/').slice(0, -1);
        for (const step of decodeURIComponent(stated[1]).split('/')) {
          if (step === '..') parts.pop(); else if (step && step !== '.') parts.push(step);
        }
        let target = parts.join('/');
        let heading = stated[2] ? decodeURIComponent(stated[2]) : '';
        // Subsections merged into their section page (Chapters 7, 8, 11, 12): open the section page at
        // the subsection heading (Neon audit 2026-12-14: Go to missed 166 cards).
        if (!(this.app.vault.getAbstractFileByPath(target) instanceof TFile)) {
          const name = target.split('/').pop().replace(/\.md$/u, '');
          const key = (name.match(/^(Appendix [A-Z]|[\d.]+)\s/u) || [])[1] || '';
          const folder = target.split('/').slice(0, -1).join('/');
          const keyOf = f => (f.basename.match(/^(Appendix [A-Z]|[\d.]+)\s/u) || [])[1] || '';
          const page = key && this.app.vault.getMarkdownFiles()
            .filter(f => f.parent?.path === folder && keyOf(f) && (key === keyOf(f) || key.startsWith(keyOf(f) + '.')))
            .sort((x, y) => keyOf(y).length - keyOf(x).length)[0];
          if (page) {
            target = page.path;
            const heads = this.app.metadataCache.getFileCache(page)?.headings || [];
            if (!heads.some(x => x.heading === heading)) {
              const h = keyOf(page) !== key && heads.find(x => x.heading.startsWith(key + ' '));
              heading = h ? h.heading : '';
            }
          }
        }
        void this.openPage(target, 0, heading);
      });
    }
    if (hit.kind === 'reference') {
      const save = card.createEl('button', { cls: 'inversion-result-action is-note', attr: { type: 'button', 'aria-label': 'Save to Notebook', title: 'Save to Notebook' } });
      const pin = save.createSpan();
      setIcon(pin, 'pin');
      save.addEventListener('click', async event => {
        event.stopPropagation();
        if (save.disabled) return;
        save.disabled = true;
        try {
          await this.saveResultNote(code, hit);
          setIcon(pin, 'check');
          window.setTimeout(() => { setIcon(pin, 'pin'); save.disabled = false; }, 1200);
          new Notice('Added to your Notebook');
        } catch (error) { save.disabled = false; new Notice('The note could not be made.'); console.error(TITLE, error); }
      });
    }
  }

  // Shown when a result's card is open: what it rests on, what rests on it, its whole chain.
  addDependencies(card, node, content) {
    const box = card.createDiv({ cls: 'inversion-deps' });
    const hoverParent = { hoverPopover: null };
    const row = (label, nodes) => {
      if (!nodes.length) return;
      const line = box.createDiv({ cls: 'inversion-deps-row' });
      line.createSpan({ cls: 'inversion-deps-label', text: label });
      line.appendText(' ');
      const list = line.createSpan({ cls: 'inversion-deps-list' });
      nodes.forEach(({ block }, i) => {
        if (i) list.appendText(' ');
        const kind = { argument: 'ARG', proposition: 'PRO' }[resultType(block)];
        const code = shownLabel(block.preprintLabel) || block.bookCode ||
          (kind && block.cardSection ? kind + ' ' + block.cardSection : '');
        const linktext = block.path.replace(/\.md$/iu, '');
        const link = list.createEl('a', { cls: 'inversion-dep-link', text: code || block.label, href: '#',
          attr: { 'aria-label': code ? code + ' — ' + block.label : block.label, 'data-href': linktext } });
        if (code) link.addClass('has-code');
        link.style.setProperty('--dep-tone', 'var(--box-' + resultType(block) + ', var(--box-neutral))');
        link.addEventListener('mouseover', event => {
          this.app.workspace.trigger('hover-link', { event, source: 'inversion-dependencies', hoverParent,
            targetEl: link, linktext, sourcePath: node.block.path });
        });
        link.addEventListener('click', event => {
          event.preventDefault();
          event.stopPropagation();
          this.openFloatingCard(block, link);
        });
      });
    };
    if (!/\*\*(?:Depends on|Dependency routes):/iu.test(content)) row('Rests on', node.restsOn);
    if (resultType(node.block) !== 'definition' && !/\*\*(?:Feeds into|Used by):/iu.test(content)) row('Supports', node.supports);
    const chain = wholeChain(node);
    if (chain.length > node.restsOn.length) {
      const toggle = box.createEl('a', { cls: 'inversion-deps-chain', text: `Everything it rests on · ${chain.length}`, href: '#' });
      toggle.addEventListener('click', event => {
        event.preventDefault();
        event.stopPropagation();
        toggle.remove();
        row('Everything it rests on', chain);
      });
    }
    return box;
  }
  markCardPart(el, codes, sourcePath) {
    el.addClass('inversion-card-part');
    const stated = [...el.querySelectorAll('p')].find(p => /^Stated at\b/u.test((p.textContent || '').trim()));
    if (stated) el.addClass('inversion-card-stated');
    const sec = stated && ((stated.textContent || '').match(/§\s?([\dA-Z]+(?:\.\d+)*)/u) || [])[1];
    // Inside a pop-up: the section goes onto the box, and the box opens at its full height, moved
    // up or down so it stays in the window (author, 2026-12-13).
    let tries = 0;
    const place = () => {
      const pop = el.isConnected ? el.closest('.hover-popover') : null;
      if (el.isConnected && !pop) return;
      const title = pop && pop.querySelector('.callout-title');
      if (!title) { if (++tries < 30) window.requestAnimationFrame(place); return; }
      for (const box of pop.querySelectorAll('.callout:not(.inversion-floating-result)')) {
        layoutResultBox(box, true);
        for (const link of box.querySelectorAll('.inversion-card-footer a.internal-link[data-href]')) {
          const target = link.getAttribute('data-href');
          const file = this.app.metadataCache.getFirstLinkpathDest(target, sourcePath);
          if (!file || !REFERENCE.test(file.path)) continue;
          const short = /^(THM|LEM|COR) /.test(link.textContent) ? link.textContent.trim() : bookCodeFor(codes, file.basename);
          styleDependency(link, short);
        }
      }
      if (sec && !title.querySelector('.inversion-card-sec')) title.createSpan({ cls: 'inversion-card-sec', text: `§${sec}` });
      this.fitCardPopover(pop);
    };
    window.requestAnimationFrame(place);
  }

  // A box pop-up that runs past the window's edge is moved to fit; only a box taller than the
  // whole window scrolls. It follows the box as late parts (formulas) change its height.
  fitCardPopover(pop) {
    const fit = () => {
      if (!pop.isConnected) { if (pop.bookFit) pop.bookFit.disconnect(); return; }
      const room = window.innerHeight, edge = 8;
      const box = pop.getBoundingClientRect();
      const top = box.height >= room - 2 * edge ? edge : Math.min(Math.max(edge, box.top), room - edge - box.height);
      if (Math.abs(top - box.top) > 0.5) pop.style.top = `${parseFloat(pop.style.top || '0') + (top - box.top)}px`;
    };
    if (!pop.bookFit && typeof ResizeObserver === 'function') { pop.bookFit = new ResizeObserver(fit); pop.bookFit.observe(pop); }
    fit();
  }

  // Every start: Contents on the left, Search on the right. The first start also opens the
  // Contents page in the middle.
  // Whatever the reader makes (a note, a canvas, a daily note) starts in My Notes, not among the
  // book's chapters (author, 2026-12-15). A folder they chose themselves stays.
  async keepNewFilesTogether() {
    const { vault } = this.app;
    if (typeof vault.getConfig !== 'function' || typeof vault.setConfig !== 'function') return;
    if (!(await vault.adapter.exists(NOTES))) await vault.createFolder(NOTES);
    // Obsidian reports 'root' when nothing was ever chosen, so the saved file is what tells.
    const file = `${vault.configDir}/app.json`;
    const saved = (await vault.adapter.exists(file)) ? JSON.parse(await vault.adapter.read(file)) : {};
    if (!saved.newFileLocation) {
      vault.setConfig('newFileFolderPath', NOTES);
      vault.setConfig('newFileLocation', 'folder');
    }
    // Canvas keeps a folder setting of its own.
    const canvas = this.app.internalPlugins?.getPluginById?.('canvas');
    const drawn = canvas?.instance?.options;
    if (drawn && !drawn.newFileLocation) {
      Object.assign(drawn, { newFileLocation: 'folder', newFileFolderPath: NOTES });
      await canvas.saveData?.(drawn);
    }
    const daily = this.app.internalPlugins?.getPluginById?.('daily-notes');
    const options = daily?.instance?.options;
    if (options && !options.folder) {
      options.folder = NOTES;
      await daily.saveData?.(options);
    }
  }

  async startReading() {
    const { workspace, vault } = this.app;
    await this.restoreNotebookPane();
    if (!vault.getAbstractFileByPath(MARKER) || !vault.getAbstractFileByPath(CONTENTS)) {
      console.warn(TITLE, 'book files not found; reader panels not opened');
      return;
    }
    // The author's local preview copy says so on every page, so edits there aren't mistaken for the book.
    try {
      const marker = JSON.parse(await vault.adapter.read(MARKER));
      if (marker.authorPreview === true) {
        document.body.addClass('inversion-author-preview');
        this.register(() => document.body.removeClass('inversion-author-preview'));
      }
      // The author's writing vault (the manuscript itself). Reading view loads the rest of the
      // chapter below as elsewhere, and Edit always edits the page on screen: decorate() moves the
      // editor to the section in view (author, 2026-12-05; continuous reading restored 2026-12-06).
      this.authorWriting = marker.kind === 'author-writing';
    } catch (error) { console.warn(TITLE, 'marker unreadable', error); }
    // The Appearance page of 0.9.22–0.9.24 is gone; a tab left open on it closes (author, 2026-12-11).
    workspace.iterateAllLeaves(leaf => { if (leaf.getViewState().type === 'inversion-book-appearance') leaf.detach(); });
    if (!this.authorWriting) await this.keepNewFilesTogether().catch(error => console.warn(TITLE, 'new-file folder not set', error));
    await workspace.ensureSideLeaf(CONTENTS_VIEW, 'left', { active: false, reveal: true });
    if (this.authorWriting) {
      workspace.getLeavesOfType(CONTENTS_VIEW).forEach(leaf => {
        if (leaf.view && typeof leaf.view.render === 'function') void leaf.view.render();
      });
      // A Companion restored with the workspace was drawn before the vault was known; draw it again
      // so it finds the pages kept in Site/ (author, 2026-12-14: only Summary came up after a restart).
      workspace.getLeavesOfType(COMPANION_VIEW).forEach(leaf => {
        if (leaf.view && typeof leaf.view.onOpen === 'function') void leaf.view.onOpen();
      });
    }
    await this.openSearch(false);
    // The middle band: where you are in the book, with previous and next page.
    await this.loadContents();
    this.markContentsLoaded();
    // Open Home when starting with no active page (both writing and downloaded vaults).
    if (!workspace.getActiveFile()) {
      const home = vault.getAbstractFileByPath(homePage(vault));
      if (home instanceof TFile) {
        try { await this.readingLeaf().openFile(home, { state: { mode: 'preview' } }); } catch (error) { console.warn(TITLE, 'Home not opened', error); }
      }
    }
    this.registerEvent(workspace.on('file-open', () => { this.decorateAll(); this.sectionChanged(); this.reportActions(); }));
    this.registerEvent(workspace.on('layout-change', () => this.reportActions()));
    this.register(() => document.querySelectorAll('.inversion-send-report').forEach(el => el.remove()));
    this.app.workspace.onLayoutReady(() => this.reportActions());
    this.registerEvent(workspace.on('layout-change', () => this.decorateAll()));
    // An open note's menu leads with Delete, the same question as on a card (author, 2026-12-14).
    this.registerEvent(workspace.on('file-menu', (menu, file, source) => {
      if (source !== 'more-options' || !(file instanceof TFile) || !isNotePath(file.path)) return;
      menu.addItem(item => item.setTitle('Delete').setIcon('trash-2').setSection('danger')
        .onClick(() => this.deleteNote((this.notes && this.notes.get(file.path)) || { path: file.path })));
    }));
    this.register(() => document.querySelectorAll('.inversion-crumb, .inversion-page-nav, .inversion-width-handle').forEach(el => el.remove()));
    this.register(() => document.body.removeClass('inversion-notes-open', 'inversion-margin-footnotes', 'inversion-margin-mine'));
    this.register(() => document.querySelectorAll('.inversion-continuation').forEach(flow => { this.endContinuation(flow); flow.remove(); }));
    this.register(() => document.querySelectorAll('.has-book-crumb').forEach(el => el.removeClass('has-book-crumb')));
    this.register(() => document.querySelectorAll('.inversion-edition-line').forEach(el => el.remove()));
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
    this.refreshNotesList();
    window.setTimeout(() => void this.renameStampedNotes(), 2000);
    this.unplaced = new Set(((await this.loadData()) || {}).unplacedNotes || []);
    this.edition = await this.localEdition();
    this.drawEditionLines();
    window.setTimeout(() => void this.checkEdition().catch(error => console.error(TITLE, error)), 4000);
    // A page drawn before the notes were read is drawn again only if it has notes to show, so most
    // pages open once and stay put (author, 2026-12-13).
    const noted = new Set([...this.notes.values()].map(note => note.page));
    if ([...(this.bareRendered || [])].some(path => noted.has(path))) {
      this.app.workspace.getLeavesOfType('markdown').forEach(leaf => {
        if (leaf.view.file && isNotablePath(leaf.view.file.path) && leaf.view.previewMode) leaf.view.previewMode.rerender(true);
      });
    }
    this.bareRendered = null;
    for (const event of ['create', 'modify', 'delete']) {
      this.registerEvent(this.app.vault.on(event, file => {
        if (isNotePath(file.path)) void this.noteChanged(file, event);
        else if (isCanvasPath(file.path)) this.refreshNotesList();
      }));
    }
    this.registerEvent(this.app.vault.on('rename', (file, oldPath) => {
      if (isNotePath(oldPath)) this.dropNote(oldPath);
      if (isNotePath(file.path)) void this.noteChanged(file, 'modify');
      if (isCanvasPath(file.path) || isCanvasPath(oldPath)) this.refreshNotesList();
    }));
    // Links clicked in the book or the reference column go to the right column.
    this.registerDomEvent(document, 'click', event => this.routeLink(event), { capture: true });
    // Selecting words in a passage offers Highlight and Note (author, 2026-12-12).
    this.registerDomEvent(document, 'mouseup', event => {
      if (event.button !== 0 || (event.target instanceof Element && event.target.closest('.inversion-selection-bar'))) return;
      window.setTimeout(() => this.offerSelection(), 0);
    });
    this.registerDomEvent(document, 'pointerdown', event => {
      if (!(event.target instanceof Element && event.target.closest('.inversion-selection-bar, mark.inversion-highlight'))) this.hideSelectionBar();
    }, { capture: true });
    this.registerDomEvent(document, 'keydown', event => { if (event.key === 'Escape') this.hideSelectionBar(); });
    this.registerDomEvent(document, 'scroll', () => this.hideSelectionBar(), { capture: true, passive: true });
    this.register(() => this.hideSelectionBar());
    const prior = (await this.loadData()) || {};
    this.referenceLeafId = prior.referenceLeafId;
    this.notebookLeafId = prior.notebookLeafId;
    this.reading = prior.reading || {};
    this.resultsOrder = RESULT_ORDERS.some(([key]) => key === prior.resultsOrder) ? prior.resultsOrder : 'book';
    this.resultsFamily = RESULT_FAMILIES.some(([key]) => key === prior.resultsFamily) ? prior.resultsFamily : 'results';
    // The panel's kinds are no longer toggled on and off (author, 2026-12-12): every kind shows.
    if (false && Array.isArray(prior.panelKinds)) {
      this.panelKinds.clear();
      prior.panelKinds.filter(kind => PANEL_KINDS.some(([k]) => k === kind)).forEach(kind => this.panelKinds.add(kind));
      this.app.workspace.getLeavesOfType(VIEW).forEach(leaf => { if (leaf.view instanceof SearchView && leaf.view.kindButtons) { leaf.view.syncKinds(); void leaf.view.refresh(); } });
    }
    if (this.reading.theme === 'hex') this.reading.theme = 'occam';
    if (this.reading.theme === 'midnight') this.reading.theme = 'abyss';
    if (this.reading.theme === 'stoa') this.reading.theme = 'stoa-light';
    if (this.reading.theme === 'occam-light') this.reading.theme = 'stoa-light';
    // Retired themes (author, 2026-12-20) open on their nearest.
    const RETIRED = { electron: 'nebula', heraclitus: 'natura', enlightenment: 'procyon-light', postmodern: 'procyon-light', symposium: 'cave', salon: 'procyon-dark', 'stoa-light': 'procyon-light', lyceum: 'procyon-dark', scroll: 'procyon-light' };
    if (RETIRED[this.reading.theme]) this.reading.theme = RETIRED[this.reading.theme];
    this.marginMode = ['off', 'footnotes', 'notes'].includes(prior.marginMode) ? prior.marginMode : (prior.notesOpen ? 'notes' : 'off');
    if (workspace.getLeavesOfType('markdown').some(leaf => leaf.view.bookEditing)) this.marginMode = 'off';
    this.applyMarginMode();
    this.applyReading();
    this.register(() => ['--book-text-size', '--file-line-width', '--book-margin-width', '--book-reading-font', '--book-leading'].forEach(name => document.body.style.removeProperty(name)));
    if (prior.opened) return;
    if (!workspace.getActiveFile()) await this.openPage(CONTENTS);
    await this.saveSettings({ opened: true });
  }

  // Under each paragraph of the boxes guide that names a kind in bold, the first box of that kind.
  async addBoxSamples(el) {
    const kinds = [...el.querySelectorAll('p > strong')].map(b => b.textContent.trim().toLowerCase()).filter(k => BOX_KINDS.includes(k));
    if (!kinds.length) return;
    const samples = await this.boxSamples();
    const holder = el.createDiv({ cls: 'inversion-box-samples' });
    for (const kind of kinds) {
      if (samples.has(kind)) await MarkdownRenderer.render(this.app, samples.get(kind), holder.createDiv(), '', this);
    }
  }

  // The first box of each kind, in book order, read once.
  boxSamples() {
    if (!this.boxSampleCache) this.boxSampleCache = (async () => {
      await this.contentsLoaded;
      const found = new Map();
      for (const { path } of this.order || []) {
        if (found.size === BOX_KINDS.length) break;
        const file = this.app.vault.getAbstractFileByPath(path);
        if (!(file instanceof TFile)) continue;
        const lines = (await this.app.vault.cachedRead(file)).split(/\r?\n/u);
        for (let i = 0; i < lines.length; i++) {
          const kind = ((lines[i].match(/^> \[!([\w-]+)\]/u) || [])[1] || '').toLowerCase();
          if (!kind) continue;
          let end = i;
          while (end < lines.length && lines[end].startsWith('>')) end++;
          if (BOX_KINDS.includes(kind) && !found.has(kind)) found.set(kind, lines.slice(i, end).join('\n').replace(/\[\^[^\]]+\]/gu, ''));
          i = end;
        }
      }
      return found;
    })();
    return this.boxSampleCache;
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
    // The lookup layout goes on the column before the page draws, so the page opens where it settles.
    if (existing) { existing.containerEl.addClass('inversion-reference-leaf'); this.fitReferenceWidth(existing, true); return existing; }
    const leaf = this.app.workspace.createLeafBySplit(this.readingLeaf(false), 'vertical');
    leaf.containerEl.addClass('inversion-reference-leaf');
    this.referenceLeafId = leaf.id;
    await this.saveSettings({ referenceLeafId: leaf.id });
    this.fitReferenceWidth(leaf, false);
    return leaf;
  }

  // The reference column is as wide as the search panel on the right, not half the window
  // (author, 2026-12-11). A column already open is narrowed only when it is far wider than
  // that, so a width the reader set by hand stays.
  fitReferenceWidth(leaf, onlyIfWide) {
    window.setTimeout(() => {
      const split = leaf.parent;
      if (!split || !split.containerEl || !Array.isArray(split.children) || split.children.length < 2) return;
      const total = split.containerEl.getBoundingClientRect().width;
      if (!total) return;
      const side = this.app.workspace.rightSplit;
      const panel = side && !side.collapsed && side.containerEl ? side.containerEl.getBoundingClientRect().width : 0;
      const want = panel > 200 ? panel : 340;
      const now = leaf.containerEl.getBoundingClientRect().width;
      if (onlyIfWide && now <= want * 1.5) return;
      const share = Math.max(18, Math.min(45, (want / total) * 100));
      const rest = (100 - share) / (split.children.length - 1);
      for (const child of split.children) {
        if (typeof child.setDimension === 'function') child.setDimension(child === leaf ? share : rest);
      }
    }, 0);
  }

  // The reading column: the book leaf the reader was last in, never the reference column.
  // A tab showing the book; null when the only one shows the Notebook or a note.
  freeReadingLeaf(except = null) {
    const { workspace } = this.app;
    const reference = this.referenceLeaf();
    const usable = leaf => leaf && leaf !== except && leaf !== reference && !leaf.bookNotebookPane && !leaf.bookCompanionPane
      && ![NOTEBOOK_VIEW, COMPANION_VIEW].includes(leaf.view?.getViewType?.());
    const recent = workspace.getMostRecentLeaf(workspace.rootSplit);
    if (usable(recent)) return recent;
    let found = null;
    workspace.iterateRootLeaves(leaf => { if (!found && usable(leaf)) found = leaf; });
    return found;
  }

  // The Notebook shares the reading tab, as Home and the book do (author, 2026-12-20): a page opened
  // while it shows takes the tab back. A split asks without taking it (opening false).
  readingLeaf(opening = true) {
    const { workspace } = this.app;
    const reference = this.referenceLeaf();
    const found = this.freeReadingLeaf();
    if (found) return found;
    let shared = null;
    workspace.iterateRootLeaves(leaf => {
      if (!shared && leaf !== reference && !leaf.bookCompanionPane && leaf.view?.getViewType?.() !== COMPANION_VIEW) shared = leaf;
    });
    if (shared) { if (opening) shared.bookNotebookPane = false; return shared; }
    const recent = workspace.getMostRecentLeaf(workspace.rootSplit);
    if (recent && recent !== reference) { workspace.setActiveLeaf(recent, { focus: false }); return workspace.getLeaf('tab'); }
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
    // Keep the conclusion guide open while a source section opens in the book.
    const fromGuide = /^(?:Site\/)?Arguments by Conclusion\.md$/u.test(leaf.view.file.path);
    const toChapter = fromGuide && /^\d+\. /u.test(target.path) && !toReference;
    if (!toChapter && toReference === (leaf === this.referenceLeaf())) return;
    event.preventDefault();
    event.stopPropagation();
    void this.openIn(toReference, target, href, leaf.view.file.path);
  }

  async openIn(toReference, file, href, sourcePath) {
    try {
      const leaf = toReference ? await this.ensureReferenceLeaf() : this.readingLeaf();
      if (toReference) leaf.containerEl.toggleClass('inversion-result-leaf', RESULT_CARD.test(file.path));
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
    for (const part of parseContents(await this.app.vault.cachedRead(file), this.resolveWikiTarget)) walk(part.items, part.title, []);
  }

  // A note open in the Notebook's pane: a back button to the Notebook, and on a passage note a card
  // top saying where it belongs (and the words it quotes), ruled off from the writing (author, 2026-12-12).
  decorateNote(view) {
    const { headerEl: header, containerEl: box, leaf } = view;
    header.querySelectorAll('.inversion-crumb, .inversion-page-nav, .inversion-backmatter-tabs, .inversion-panel-openers').forEach(el => el.remove());
    const note = this.notes && this.notes.get(view.file.path);
    box.addClass('inversion-note-leaf');
    // A note is open to be written in (author, 2026-12-14): always editing (Live Preview), and where
    // Obsidian puts its view switch, a close button that goes back to the Notebook.
    if (typeof view.getMode === 'function' && view.getMode() !== 'source') {
      const state = view.getState();
      void view.setState({ ...state, mode: 'source', source: false }, { history: false });
    }
    const actions = header.querySelector('.view-actions');
    const modeButton = view.modeButtonEl || (actions && [...actions.querySelectorAll('.view-action')]
      .find(b => /edit|reading view|current view/i.test(b.getAttribute('aria-label') || '')));
    if (modeButton) modeButton.addClass('inversion-note-mode-hidden');
    if (actions && !actions.querySelector('.inversion-note-close')) {
      const close = createEl('button', { cls: 'clickable-icon view-action inversion-note-close', attr: { type: 'button', 'aria-label': 'Close' } });
      setIcon(close, 'x');
      close.addEventListener('click', () => {
        if (leaf.bookNotebookPane) void leaf.setViewState({ type: NOTEBOOK_VIEW, active: true });
        else leaf.detach();
      });
      actions.prepend(close);
    }
    // A trash can beside the close (author, 2026-12-20): the X only closes, the can deletes, after the
    // same short question as everywhere else, then the note's pane goes back to the Notebook.
    if (actions && !actions.querySelector('.inversion-note-trash')) {
      const trash = createEl('button', { cls: 'clickable-icon view-action inversion-note-trash', attr: { type: 'button', 'aria-label': 'Delete' } });
      setIcon(trash, 'trash-2');
      trash.addEventListener('click', () => {
        const path = view.file && view.file.path;
        if (!path) return;
        this.deleteNote((this.notes && this.notes.get(path)) || { path }, () => {
          if (leaf.bookNotebookPane) void leaf.setViewState({ type: NOTEBOOK_VIEW, active: true });
          else leaf.detach();
        });
      });
      actions.prepend(trash);
    }
    box.toggleClass('is-passage-note', Boolean(note));
    let back = header.querySelector('.inversion-note-back');
    if (leaf.bookNotebookPane) {
      if (!back) {
        back = createDiv({ cls: 'inversion-band-tray inversion-note-back' });
        const button = back.createEl('button', { cls: 'inversion-notebook-home', attr: { type: 'button', 'aria-label': 'Notebook' } });
        setIcon(button, 'notebook-pen');
        button.addEventListener('click', () => void leaf.setViewState({ type: NOTEBOOK_VIEW, active: true }));
        header.prepend(back);
      }
    } else if (back) back.remove();
    // The trail, as on a book page: where the note belongs, then the note (author, 2026-12-12).
    header.querySelectorAll('.inversion-note-crumb').forEach(el => el.remove());
    header.addClass('has-book-crumb');
    const crumb = createDiv({ cls: 'inversion-crumb inversion-note-crumb' });
    const section = note ? appendixLabel(note.page.split('/').pop().replace(/\.md$/u, '')) : '';
    const first = crumb.createEl('a', { cls: 'inversion-crumb-link', text: note ? section : 'Notebook', href: '#' });
    first.addEventListener('click', event => {
      event.preventDefault();
      if (note) void this.openPassage(note);
      else void leaf.setViewState({ type: NOTEBOOK_VIEW, active: true });
    });
    crumb.createSpan({ cls: 'inversion-crumb-sep', text: '›' });
    const name = view.file.basename.replace(/^[^·]+ · /u, '');
    crumb.createSpan({ cls: 'inversion-crumb-here', text: note ? name : view.file.basename });
    const after = header.querySelector('.inversion-note-back');
    header.insertBefore(crumb, after ? after.nextSibling : header.firstChild);
    box.querySelectorAll(':scope > .inversion-note-top').forEach(el => el.remove());
    if (!note || !note.mark) return;
    const top = createDiv({ cls: 'inversion-note-top' });
    // The quoted words are the way back to them in the book (author, 2026-12-20).
    const quote = top.createEl('a', { cls: 'inversion-note-top-quote is-link', href: '#', attr: { 'aria-label': 'Go to the passage' } });
    quote.setText(`“${note.mark}”`);
    setIcon(quote.createSpan({ cls: 'inversion-note-top-go' }), 'arrow-up-right');
    quote.addEventListener('click', event => { event.preventDefault(); void this.openPassage(note); });
    box.insertBefore(top, view.contentEl);
  }

  decorateAll() {
    if (!this.where) return;
    this.app.workspace.getLeavesOfType('markdown').forEach(leaf => this.decorate(leaf.view));
  }

  decorate(view) {
    if (!(view instanceof MarkdownView) || !view.headerEl) return;
    // Writing vault: Reading view may show a later section of the chapter, loaded below the page
    // that was opened. Switching to editing then opens the section on screen, at its heading,
    // so Edit always edits the page on screen (author, 2026-12-05 and 2026-12-06).
    if (this.authorWriting && view.file && typeof view.getMode === 'function' && view.getMode() === 'source'
        && view.bookCurrent && view.bookCurrent.path !== view.file.path) {
      const target = view.bookCurrent;
      view.bookCurrent = null;
      const file = this.app.vault.getAbstractFileByPath(target.path);
      if (file instanceof TFile) {
        const eState = target.heading ? { subpath: `#${target.heading}` } : undefined;
        void view.leaf.openFile(file, { state: { mode: 'source' }, eState });
        return;
      }
    }
    if (view.file && isNotebookPage(view.file.path)) { this.decorateNote(view); return; }
    // A link followed from a note in the Notebook's pane: the page opens in the reading column and
    // the pane goes back to the note.
    if (view.leaf.bookNotebookPane && view.file && !view.leaf.bookRedirecting && !this.freeReadingLeaf(view.leaf)) view.leaf.bookNotebookPane = false;
    if (view.leaf.bookNotebookPane && view.file && !view.leaf.bookRedirecting) {
      const leaf = view.leaf, file = view.file;
      leaf.bookRedirecting = true;
      void (async () => {
        try {
          await this.readingLeaf().openFile(file, { state: { mode: 'preview' }, active: true });
          if (leaf.history && typeof leaf.history.back === 'function' && leaf.history.backHistory?.length) await leaf.history.back();
          else await leaf.setViewState({ type: NOTEBOOK_VIEW });
        } catch (error) { console.error(TITLE, error); }
        finally { leaf.bookRedirecting = false; }
      })();
      return;
    }
    view.containerEl.removeClass('inversion-note-leaf', 'is-passage-note');
    view.containerEl.querySelectorAll(':scope > .inversion-note-top').forEach(el => el.remove());
    view.headerEl.querySelectorAll('.inversion-note-back, .inversion-note-crumb, .inversion-note-close, .inversion-note-trash').forEach(el => el.remove());
    view.headerEl.querySelectorAll('.inversion-note-mode-hidden').forEach(el => el.removeClass('inversion-note-mode-hidden'));
    this.followEditing(view);
    this.drawEditionLine(view);
    const header = view.headerEl;
    const place = view.file && this.where.get(view.file.path);
    header.querySelectorAll('.inversion-crumb, .inversion-page-nav, .inversion-backmatter-tabs, .inversion-panel-openers').forEach(el => el.remove());
    if (view.bookPath !== (view.file && view.file.path)) { view.bookPath = view.file && view.file.path; view.bookCurrent = null; }
    // Glossary, Index, Symbols, Bibliography and named results are looked up, not read through.
    view.containerEl.toggleClass('inversion-reference-page', Boolean(view.file && isReferencePath(view.file.path)));
    // The Glossary's headwords take the accent, as on the website (author, 2026-12-18).
    view.containerEl.toggleClass('inversion-glossary-page', Boolean(view.file && view.file.path === GLOSSARY));
    if (view.leaf && view.leaf.containerEl) view.leaf.containerEl.toggleClass('inversion-reference-leaf', Boolean(view.file && isReferencePath(view.file.path)));
    // A result card keeps the page's reading width, however wide the pane (author, 2026-12-11).
    view.containerEl.toggleClass('inversion-result-card', Boolean(view.file && RESULT_CARD.test(view.file.path)));
    if (view.leaf && view.leaf.containerEl) view.leaf.containerEl.toggleClass('inversion-result-leaf', Boolean(view.file && RESULT_CARD.test(view.file.path)));
    if (view.file && isReferencePath(view.file.path) && !isNotePath(view.file.path)) {
      // The back-matter panel: its band switches between the four back-matter pages.
      if (REFERENCE_PAGES.has(view.file.path)) this.lastBackMatter = view.file.path;
      header.toggleClass('has-book-crumb', true);
      this.drawBackMatterTabs(header, view.file.path);
      this.placeEditSwitch(view);
      return;
    }
    // The trail goes in first, so nothing drawn after it can keep it off the band.
    header.toggleClass('has-book-crumb', Boolean(place));
    if (place) {
      const crumb = createDiv({ cls: 'inversion-crumb' });
      const title = header.querySelector('.view-header-title-container');
      header.insertBefore(crumb, title ? title.nextSibling : null);
      const current = view.bookCurrent || { path: view.file.path, heading: null };
      this.drawCrumb(crumb, this.where.get(current.path) || place, current.heading && this.headingPlace.get(`${current.path}#${current.heading}`));
    }
    // Each control on its own: one that fails is logged and the rest still appear.
    const attempt = (name, run) => { try { run(); } catch (error) { console.error(TITLE, name, error); } };
    // A Companion page (Outline, Summary, Rights…) is not the book: no reading band above it,
    // only the way back to the Companion (author, 2026-12-13).
    const companionPaths = new Set(resourceNotes(this.app.vault, this.authorWriting).map(item => item.path));
    const companionPage = Boolean(view.file && companionPaths.has(view.file.path));
    // Right side of the band: the margin group with the edit switch, then Obsidian's more-options
    // at the far right; the trail keeps the left (author, 2026-12-05).
    if (!companionPage) attempt('notes switch', () => {
      const nav = createDiv({ cls: 'inversion-page-nav' });
      header.insertBefore(nav, header.querySelector('.view-actions'));
      // Footnotes or the reader's notes, joined because the margin shows one or the other; editing
      // stands apart beside them. Editing still empties the margin (author, 2026-12-07).
      nav.toggleClass('is-editing-page', Boolean(view.bookEditing));
      // Text and Theme are in the left panel's band now (author, 2026-12-20), so the trail has the room.
      const group = nav.createDiv({ cls: 'inversion-margin-switch', attr: { role: 'group', 'aria-label': 'Margin' } });
      for (const [mode, icon] of [['footnotes', '[1]'], ['notes', MARGIN_ICON]]) {
        const button = group.createEl('button', { cls: 'inversion-notes-switch', attr: { 'data-mode': mode } });
        drawIcon(button, icon);
        button.addEventListener('click', () => this.chooseMargin(view, mode, edit));
      }
      // No Notebook button here: the Contents row opens it (author, 2026-12-14).
      // Obsidian's own edit/read switch stays where Obsidian puts it, a quiet icon in the header's
      // actions, not a tile beside the margin pair (author, 2026-12-14: editing is there, in the background).
      const edit = view.modeButtonEl || [...header.querySelectorAll('.view-actions .view-action')]
        .find(b => /edit|reading view|current view/i.test(b.getAttribute('aria-label') || ''));
      this.keepEditInHeader(header, edit);
      this.syncMarginSwitches();
    });
    attempt('companion back', () => {
      if (!companionPage) return;
      // The Companion's pages get a band like the back matter's: one tab each, the open one lit, and no
      // Companion button of its own; the Contents row opens the Companion (author, 2026-12-14).
      this.drawCompanionTabs(header, view.file.path, view.leaf);
      this.placeEditSwitch(view);
    });
    attempt('column edges', () => this.addWidthHandles(view));
    if (place) attempt('scroll trail', () => this.followScroll(view));

    // No previous/next arrows: the Contents panel and the continuous page do that work (author, 2026-12-05).
    view.bookNavUpdate = () => {};
  }

  // ---------- The cycle, from §4.6 (author, 2026-12-12) ----------
  // After the last paragraph of §4.6 Singularity, a line opens the cycle animation. The reader draws
  // it; the page's text never holds it, so the PDF, EPUB and website are untouched.
  async cycleBodyEnd(path) {
    this.cycleEnds = this.cycleEnds || new Map();
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof TFile)) return -1;
    const cached = this.cycleEnds.get(path);
    if (cached && cached.mtime === file.stat.mtime) return cached.line;
    const lines = (await this.app.vault.cachedRead(file)).split(/\r?\n/u);
    let i = lines.length - 1;
    // Skip blank lines, the page footer, and the footnote definitions with their indented lines.
    while (i >= 0 && (!lines[i].trim() || isFooterLine(lines[i]) || /^\[\^[^\]]+\]:/u.test(lines[i]) || /^(?: {2,}|\t)\S/u.test(lines[i]))) i--;
    this.cycleEnds.set(path, { mtime: file.stat.mtime, line: i });
    return i;
  }

  async addCycleLink(el, ctx) {
    const info = ctx.getSectionInfo(el);
    if (!info) return;
    const end = await this.cycleBodyEnd(ctx.sourcePath);
    if (end < info.lineStart || end > info.lineEnd || el.querySelector('.inversion-cycle-link')) return;
    const line = el.createDiv({ cls: 'inversion-cycle-link' });
    const link = line.createEl('a', { text: 'Watch the cycle ›', href: '#' });
    link.addEventListener('click', event => { event.preventDefault(); void this.openCycle(); });
  }

  // ---------- New editions ----------
  editionPath() { return `${this.manifest.dir}/${EDITION_FILE}`; }

  async localEdition() {
    if (this.authorWriting) return null;
    const adapter = this.app.vault.adapter;
    if (!(await adapter.exists(this.editionPath()))) return null;
    try { return JSON.parse(await adapter.read(this.editionPath())); } catch { return null; }
  }

  // At most twice a day, ask GitHub for the latest release of the reader vault.
  async checkEdition(force = false) {
    const local = await this.localEdition();
    if (!local || !local.repository) return;
    const prior = (await this.loadData()) || {};
    let latest = prior.latestEdition;
    if (force || !prior.editionChecked || Date.now() - prior.editionChecked > 12 * 3600 * 1000) {
      const reply = await requestUrl({ url: `https://api.github.com/repos/${local.repository}/releases/latest`, headers: { Accept: 'application/vnd.github+json' }, throw: false });
      if (reply.status !== 200) return;
      latest = reply.json && reply.json.tag_name;
      let latestInfo = null;
      if (latest) {
        const raw = `https://raw.githubusercontent.com/${local.repository}/${encodeURIComponent(latest)}/.obsidian/plugins/${this.manifest.id}/${EDITION_FILE}`;
        const file = await requestUrl({ url: raw, throw: false });
        if (file.status === 200) { try { const j = JSON.parse(file.text); latestInfo = { edition: j.edition, reader: j.reader }; } catch {} }
      }
      await this.saveSettings({ editionChecked: Date.now(), latestEdition: latest, latestInfo });
      prior.latestInfo = latestInfo;
    }
    const info = prior.latestInfo || null;
    const newBook = info ? isNewerEdition(info.edition, local.edition) : isNewerEdition(latest, local.edition);
    const newReader = !!(info && info.reader && isNewerEdition(info.reader, this.manifest.version));
    this.newEdition = latest && (newBook || newReader) ? latest : null;
    // What the reader sees: the number that moved, never the release's address.
    this.newLabel = !this.newEdition ? '' : [newBook ? `Book ${info ? info.edition : latest}` : '', newReader ? `Obsidian Edition ${info.reader}` : ''].filter(Boolean).join(' · ');
    this.drawEditionLines();
    if (!this.newEdition) return;
    this.app.workspace.getLeavesOfType(CONTENTS_VIEW).forEach(leaf => { if (leaf.view instanceof ContentsView) void leaf.view.render(); });
    if (prior.editionAnnounced !== this.newEdition) {
      new Notice(`An update is out: ${this.newLabel}`, 10000);
      await this.saveSettings({ editionAnnounced: this.newEdition });
    }
  }

  // The foot of the Home page: the edition, and the update when there is one (author, 2026-12-12).
  // Drawn by the reader, never written into the page.
  drawEditionLines() {
    this.markHome();
    this.app.workspace.getLeavesOfType('markdown').forEach(leaf => this.drawEditionLine(leaf.view));
  }

  // A new edition lights a gold dot on the Home button until the reader updates (author, 2026-12-15:
  // one sign, on Home; clicking it lands on the update at the top of Home).
  markHome() {
    const book = this.bookVersion();
    document.querySelectorAll('.inversion-book-version-button').forEach(button => button.setText(book || `v${this.manifest.version}`));
    // The dot sits on the house tab, which replaced the Home row (author, 2026-12-20).
    document.querySelectorAll('.inversion-toc-tab[data-tab="home"]').forEach(button => {
      button.toggleClass('has-update', !!this.newEdition);
      button.setAttribute('aria-label', this.newEdition ? 'Home · Update available' : 'Home');
    });
  }

  // The book's edition: from edition.json in the Obsidian Edition, from website/data/release.json in the writing vault.
  bookVersion() {
    let version = this.edition && this.edition.edition;
    if (!version && this.authorWriting) {
      try {
        const base = this.app.vault.adapter.getBasePath ? this.app.vault.adapter.getBasePath() : this.app.vault.adapter.basePath;
        // The writing vault can be opened through a junction: follow it to the manuscript folder first.
        const fs = require('fs');
        version = JSON.parse(fs.readFileSync(require('path').join(fs.realpathSync(base), '..', 'website', 'data', 'release.json'), 'utf8')).version;
      } catch (error) { console.error(TITLE, error); }
    }
    return version ? `v${String(version).replace(/^v/iu, '')}` : '';
  }

  drawEditionLine(view) {
    if (!(view instanceof MarkdownView) || !view.contentEl) return;
    const host = view.contentEl.querySelector('.markdown-reading-view .markdown-preview-sizer');
    if (!host) return;
    host.querySelectorAll(':scope .inversion-edition-line, :scope .inversion-home-title').forEach(el => el.remove());
    // Home opens under the book's title, large and centred, as the website's Home does, in place of the page name.
    if (!view.file || view.file.path !== homePage(this.app.vault)) return;
    const title = createDiv({ cls: 'inversion-home-title' });
    title.createDiv({ cls: 'inversion-home-title-main', text: 'The Inversion of Greatness' });
    title.createDiv({ cls: 'inversion-home-subtitle', text: 'From the Nature of Necessity to Maximum Possibility' });
    const top = host.querySelector(':scope > .mod-header');
    if (top) top.after(title); else host.prepend(title);
    // Under the title (author, 2026-12-15): the book's edition, the Obsidian Edition's version, and one
    // button that brings both up to the latest release on GitHub.
    const book = this.bookVersion();
    if (!book) return;
    const box = createDiv({ cls: 'inversion-edition-line' });
    title.after(box);
    const item = (label, value) => {
      const part = box.createSpan({ cls: 'inversion-edition-item' });
      part.createSpan({ cls: 'inversion-edition-label', text: label });
      part.createSpan({ cls: 'inversion-edition-value', text: value });
    };
    item('Book', book);
    item('Plugin', this.manifest.version);
    if (!this.edition || !this.edition.edition) return;
    const button = box.createEl('button', { cls: 'inversion-edition-update' });
    if (this.newEdition) {
      button.addClass('mod-cta');
      button.setText(`Update to ${this.newLabel || this.newEdition}`);
      button.addEventListener('click', () => this.confirmUpdate());
    } else {
      button.setText('Check for updates');
      button.addEventListener('click', async () => {
        button.disabled = true;
        await this.checkEdition(true).catch(error => console.error(TITLE, error));
        if (!this.newEdition) new Notice('Up to date');
        this.drawEditionLines();
      });
    }
  }

  versionMenu(event) {
    const book = this.bookVersion();
    const menu = new Menu();
    if (book) {
      menu.addItem(item => item.setTitle(`Book ${book}`).setIcon('book-open').setDisabled(true));
    }
    menu.addItem(item => item.setTitle(`Plugin ${this.manifest.version}`).setIcon('puzzle').setDisabled(true));
    if (this.edition && this.edition.edition) {
      menu.addSeparator();
      if (this.newEdition) menu.addItem(item => item.setTitle(`Update to ${this.newLabel || this.newEdition}`).setIcon('download').onClick(() => this.confirmUpdate()));
      else menu.addItem(item => item.setTitle('Check for updates').setIcon('refresh-cw').onClick(async () => {
        await this.checkEdition(true).catch(error => console.error(TITLE, error));
        if (!this.newEdition) new Notice('Up to date');
      }));
    }
    menu.showAtMouseEvent(event);
  }

  confirmUpdate() {
    const tag = this.newEdition;
    if (!tag) return;
    const modal = new Modal(this.app);
    modal.titleEl.setText(`Update to ${this.newLabel || tag}`);
    modal.contentEl.createEl('p', { text: 'The book’s pages are replaced with the new edition. Your notes stay as they are, and so does any page you changed yourself: its new version goes beside it.' });
    const row = modal.contentEl.createDiv({ cls: 'modal-button-container' });
    row.createEl('button', { text: 'Not now' }).addEventListener('click', () => modal.close());
    const go = row.createEl('button', { cls: 'mod-cta', text: 'Update' });
    go.addEventListener('click', () => { modal.close(); void this.updateEdition(tag).catch(error => { console.error(TITLE, error); new Notice('The update stopped. Nothing of yours was changed; try again later.'); }); });
    modal.open();
  }

  async updateEdition(tag) {
    if (this.updating) return;
    this.updating = true;
    try {
      const adapter = this.app.vault.adapter;
      const local = await this.localEdition();
      if (!local) return;
      const raw = (path, at = tag) => `https://raw.githubusercontent.com/${local.repository}/${encodeURIComponent(at)}/${path.split('/').map(encodeURIComponent).join('/')}`;
      const editionRel = `.obsidian/plugins/${this.manifest.id}/${EDITION_FILE}`;
      const reply = await requestUrl({ url: raw(editionRel) });
      const remote = JSON.parse(reply.text);
      const configDir = this.app.vault.configDir;
      const here = path => path.startsWith('.obsidian/') ? configDir + path.slice('.obsidian'.length) : path;
      const old = local.files || {};
      const ownPlugin = `.obsidian/plugins/${this.manifest.id}/`;
      const paths = Object.keys(remote.files || {}).filter(path => !READERS_OWN.test(path))
        .sort((a, b) => Number(a.startsWith(ownPlugin)) - Number(b.startsWith(ownPlugin)));
      const ensureFolder = async path => {
        const folder = path.split('/').slice(0, -1).join('/');
        if (folder && !(await adapter.exists(folder))) await adapter.mkdir(folder);
      };
      // The reader's own pages: their version stays; the new edition's goes beside it, and the
      // paragraphs the book changed are listed, so a translation can follow them.
      const besideFolder = `${EDITION_UPDATES} ${tag}`;
      const kept = [];
      const paragraphs = text => text.replace(/\r\n/gu, '\n').split(/\n\s*\n/u).map(p => p.trim()).filter(Boolean);
      const keepTheirs = async (path, fresh) => {
        const copy = `${besideFolder}/${path}`;
        await ensureFolder(copy);
        await adapter.writeBinary(copy, fresh);
        let was = [];
        if (old[path] && local.edition) {
          const prior = await requestUrl({ url: raw(path, local.edition), throw: false });
          if (prior.status === 200) was = paragraphs(prior.text);
        }
        const now = paragraphs(new TextDecoder().decode(fresh));
        const gone = was.filter(p => !now.includes(p)), added = now.filter(p => !was.includes(p));
        kept.push({ path, gone, added, before: was.length > 0 });
      };
      const changedPages = new Set();
      let pluginChanged = false;
      const notice = new Notice('Updating the book…', 0);
      let done = 0;
      for (const path of paths) {
        done++;
        if (done % 25 === 0) notice.setMessage(`Updating the book… ${done} of ${paths.length}`);
        const target = here(path);
        let theirs = false;
        if (await adapter.exists(target)) {
          const hash = await editionHash(path, await adapter.readBinary(target));
          if (hash === remote.files[path]) continue;
          // Obsidian's own settings, once the reader changes them, are theirs.
          if (path.startsWith('.obsidian/') && !path.startsWith(ownPlugin) && !path.startsWith('.obsidian/snippets/') && hash !== old[path]) continue;
          // Changed by the reader (or a page of their own where the book now puts one).
          theirs = hash !== old[path] && path.endsWith('.md') && !path.startsWith('.obsidian/');
          if (theirs && old[path] === remote.files[path]) continue;
        }
        const file = await requestUrl({ url: raw(path) });
        if (theirs) { await keepTheirs(path, file.arrayBuffer); continue; }
        await ensureFolder(target);
        await adapter.writeBinary(target, file.arrayBuffer);
        if (path.endsWith('.md')) changedPages.add(target);
        if (path.startsWith(ownPlugin)) pluginChanged = true;
      }
      // Pages the new edition no longer has: removed, unless the reader changed them.
      // A page renamed only in its capitals is the same file on Windows and Mac: never removed.
      const fresh = new Set(Object.keys(remote.files || {}).map(path => path.toLowerCase()));
      for (const path of Object.keys(old)) {
        if (fresh.has(path.toLowerCase()) || READERS_OWN.test(path)) continue;
        const target = here(path);
        if (!(await adapter.exists(target))) continue;
        if ((await editionHash(path, await adapter.readBinary(target))) !== old[path]) continue;
        await adapter.remove(target);
        if (path.endsWith('.md')) changedPages.add(target);
      }
      if (kept.length) {
        const list = [`# What ${tag} changed in your pages`, '',
          `Your versions of these pages stay as they are. The new edition's pages are beside this note, in the same folders.`, ''];
        for (const page of kept) {
          list.push(`## ${page.path.replace(/\.md$/u, '')}`, '');
          if (!page.before) { list.push('New in this edition, or no earlier copy to compare.', ''); continue; }
          for (const p of page.gone) list.push('Was:', '', ...p.split('\n').map(l => `> ${l}`), '');
          for (const p of page.added) list.push('Now:', '', ...p.split('\n').map(l => `> ${l}`), '');
        }
        await ensureFolder(`${besideFolder}/x`);
        await adapter.write(`${besideFolder}/What changed.md`, list.join('\n'));
      }
      // The edition file goes last, so an interrupted update simply runs again.
      await adapter.write(this.editionPath(), reply.text);
      // Notes on pages that changed may need to follow their passage to its new wording.
      for (const [path, note] of this.notes || []) if (changedPages.has(note.page)) this.unplaced.add(path);
      await this.saveSettings({ unplacedNotes: [...this.unplaced], latestEdition: tag });
      this.newEdition = null;
      this.edition = remote;
      this.drawEditionLines();
      notice.hide();
      this.app.workspace.getLeavesOfType(CONTENTS_VIEW).forEach(leaf => { if (leaf.view instanceof ContentsView) void leaf.view.render(); });
      const yours = kept.length ? ` Your own versions of ${kept.length} page${kept.length === 1 ? '' : 's'} stayed; the new ones are in ${besideFolder}.` : '';
      new Notice(`Updated to ${[remote.edition && `Book ${remote.edition}`, remote.reader && `Obsidian Edition ${remote.reader}`].filter(Boolean).join(' · ')}.${yours}${pluginChanged ? ' Restart Obsidian to finish.' : ''}`, 12000);
    } finally {
      this.updating = false;
    }
  }

  // A note whose paragraph an update reworded follows it: the passage that reads most like the
  // note's saved opening, on the same page, takes it. Only notes on pages the update changed move.
  reanchorNotes(page, key, text, lineOf) {
    if (!this.notes) return;
    // A note that marks words follows them: when the page is edited and its passage's key changes,
    // the passage that holds the marked words and reads like the note's saved opening takes it, so a
    // highlight never drops off its words (author, 2026-12-20).
    const words = normalizeSpace(text);
    for (const [path, note] of this.notes) {
      if (note.page !== page || note.key === key || !note.mark) continue;
      if (!words.includes(normalizeSpace(note.mark))) continue;
      if (passageLikeness(note.quote, text.slice(0, 140)) < 0.5) continue;
      note.key = key;
      note.quote = text.slice(0, 140);
      const line = typeof lineOf === 'function' ? lineOf() : null;
      if (typeof line === 'number') note.line = line;
      if (this.unplaced) this.unplaced.delete(path);
      const file = this.app.vault.getAbstractFileByPath(path);
      if (file instanceof TFile) void this.app.vault.modify(file, noteFile(note));
    }
    if (!this.unplaced || !this.unplaced.size) return;
    let moved = false;
    for (const path of [...this.unplaced]) {
      const note = this.notes.get(path);
      if (!note) { this.unplaced.delete(path); moved = true; continue; }
      if (note.page !== page) continue;
      if (note.key === key) { this.unplaced.delete(path); moved = true; continue; }
      if (passageLikeness(note.quote, text.slice(0, 140)) < 0.6) continue;
      note.key = key;
      note.quote = text.slice(0, 140);
      this.unplaced.delete(path);
      moved = true;
      const file = this.app.vault.getAbstractFileByPath(path);
      if (file instanceof TFile) void this.app.vault.modify(file, noteFile(note));
    }
    if (moved) {
      window.clearTimeout(this.savingUnplaced);
      this.savingUnplaced = window.setTimeout(() => void this.saveSettings({ unplacedNotes: [...this.unplaced] }), 500);
    }
  }

  // ---------- Readers' notes ----------
  // Read in parallel and set whole, so no page draws with half the notes (author, 2026-12-13).
  async loadNotes() {
    if (!this.footnotes) this.footnotes = new Map();
    const files = this.app.vault.getMarkdownFiles().filter(file => isNotePath(file.path));
    const notes = new Map();
    const read = await Promise.all(files.map(async file => parseNote(file.path, await this.app.vault.cachedRead(file))));
    read.forEach(note => { if (note) notes.set(note.path, note); });
    this.notes = notes;
    this.notesStamp = (this.notesStamp || 0) + 1;
  }

  dropNote(path) {
    const old = this.notes && this.notes.get(path);
    if (!old) return null;
    this.notes.delete(path);
    return old;
  }

  async noteChanged(file, event) {
    if (!this.notes) return;
    this.notesStamp = (this.notesStamp || 0) + 1;
    const old = this.dropNote(file.path);
    if (event !== 'delete' && file instanceof TFile) {
      const note = parseNote(file.path, await this.app.vault.read(file));
      if (note) this.notes.set(file.path, note);
    }
    // A note open for writing saves as it is typed; its own saves leave the page alone (author, 2026-12-13).
    if (this.editingNotes && this.editingNotes.has(file.path)) return;
    const pages = new Set([old && old.page, this.notes.get(file.path) && this.notes.get(file.path).page].filter(Boolean));
    window.clearTimeout(this.noteRedraw);
    this.noteRedraw = window.setTimeout(() => { pages.forEach(page => this.redrawPage(page)); this.refreshNotesList(); }, 150);
  }

  refreshNotesList() {
    this.app.workspace.getLeavesOfType(NOTEBOOK_VIEW).forEach(leaf => { if (leaf.view instanceof NotebookView) void leaf.view.paint(); });
    this.app.workspace.getLeavesOfType(VIEW).forEach(leaf => {
      const view = leaf.view;
      if (view instanceof SearchView && view.filter === 'note' && !view.results.querySelector('.is-editing')) view.showAllNotes();
    });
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
      return { ...note, kind: 'note', label: title, title, snippet: note.text, key: searchWords(title).join(' '), body: normalize(`${note.text} ${note.mark || ''} ${note.quote}`) };
    }).sort((a, b) => (order(a.page) - order(b.page)) || (a.line - b.line));
  }

  // Each passage gets a + in the margin, and its notes beside it. As in Quill, a note is
  // written and edited in its own margin card; the note file never has to be opened.
  // Footnotes in the margin (author, 2026-12-05): with the margin switched on, each footnote sits
  // beside the passage that cites it, as a quiet card above the reader's own notes, and the list
  // at the end of the page is hidden. Switched off, Obsidian's footnotes are untouched.
  footnotesFor(path) {
    if (!this.footnotes.has(path)) {
      const file = this.app.vault.getAbstractFileByPath(path);
      this.footnotes.set(path, file instanceof TFile ? this.app.vault.cachedRead(file).then(footnoteTexts) : Promise.resolve(new Map()));
    }
    return this.footnotes.get(path);
  }

  addFootnoteCards(el, margin, path) {
    if (el.querySelector('section.footnotes')) return;
    const refs = [...el.querySelectorAll('sup.footnote-ref, sup[data-footnote-id]')];
    if (!refs.length) return;
    void this.footnotesFor(path).then(texts => {
      if (!texts.size) return;
      this.pagesWithFootnotes = this.pagesWithFootnotes || new Set();
      this.pagesWithFootnotes.add(path);
      const cards = [];
      for (const sup of refs) {
        const n = Number((sup.textContent || '').replace(/\D+/gu, ''));
        const text = texts.get(n);
        if (!text || margin.querySelector(`:scope > [data-footnote="${n}"]`)) continue;
        this.footnoteHosts.set(sup, { path, n, text });
        const card = createDiv({ cls: 'inversion-margin-footnote', attr: { 'data-footnote': String(n) } });
        card.createSpan({ cls: 'inversion-footnote-number', text: String(n) });
        const body = card.createDiv({ cls: 'inversion-footnote-text' });
        void MarkdownRenderer.render(this.app, tidyCitations(text), body, path, this);
        cards.push(card);
        // With the margin on, the number points at its card instead of jumping to the page's end.
        const link = sup.querySelector('a') || sup;
        link.addEventListener('click', event => {
          const host = el.closest('.markdown-reading-view');
          if (!host || !host.hasClass('notes-margin')) return;
          event.preventDefault();
          event.stopPropagation();
          card.addClass('is-flash');
          window.setTimeout(() => card.removeClass('is-flash'), 1400);
        }, true);
      }
      if (!cards.length) return;
      margin.prepend(...cards);
      el.addClass('has-footnotes');
      this.refitMargins();
    }).catch(error => console.error(TITLE, error));
  }

  decorateBlock(el, ctx) {
    if (!this.notes) (this.bareRendered || (this.bareRendered = new Set())).add(ctx.sourcePath);
    const text = normalizeSpace(el.textContent);
    if (text.length < 2 || el.querySelector(':scope > hr')) return;
    // A heading holds notes on its section as a whole, added from the band (author, 2026-12-12).
    if (el.matches('h1, h2, h3, h4, h5, h6') || el.querySelector(':scope > :is(h1, h2, h3, h4, h5, h6)')) el.addClass('is-heading');
    const key = passageKey(text);
    this.reanchorNotes(ctx.sourcePath, key, text, () => { const info = ctx.getSectionInfo(el); return info ? info.lineStart : null; });
    el.addClass('inversion-notable');
    // The margin holds the passage's notes and, under them, the + where a new one would go.
    const margin = el.createDiv({ cls: 'inversion-margin' });
    const notes = this.notesFor(ctx.sourcePath, key);
    for (const note of notes) if (!isBareHighlight(note)) this.showCard(margin.createDiv({ cls: 'inversion-margin-note' }), note);
    for (const note of notes) {
      if (!note.mark) continue;
      paintWords(el, note.mark, note.highlight ? 'inversion-highlight' : 'inversion-quoted',
        note.highlight ? event => { event.stopPropagation(); this.showSelectionBar(event.target, { highlight: note, block: el }); } : null, note.highlight ? mark => this.hoverNote(mark, note) : null);
    }
    el.toggleClass('has-notes', margin.childElementCount > 0);
    if (margin.childElementCount) this.refitMargins();
    this.addFootnoteCards(el, margin, ctx.sourcePath);
    const flash = this.pendingFlash;
    if (flash && flash.page === ctx.sourcePath && flash.key === key) {
      this.pendingFlash = null;
      el.addClass('is-flash');
      window.setTimeout(() => el.scrollIntoView({ block: 'center', behavior: 'smooth' }), 50);
      window.setTimeout(() => el.removeClass('is-flash'), 2200);
    }
    const passage = () => { const info = ctx.getSectionInfo(el); return { page: ctx.sourcePath, line: info ? info.lineStart : 0, key, quote: text.slice(0, 140) }; };
    el.bookPassage = passage;
    const count = margin.childElementCount;
    if (count) {
      // Notes hidden: a thin accent line in the margin beside the line. The pointer on it, and only
      // there, shows the note; a click shows all notes. Notes are added from highlights; no + (author, 2026-12-13).
      // The name is hidden text, not aria-label, so no tooltip sits on top of the note.
      const mark = el.createEl('button', { cls: 'inversion-note-mark' });
      mark.createSpan({ cls: 'inversion-hidden-name', text: count === 1 ? 'Open the note' : `Open ${count} notes` });
      mark.addEventListener('click', event => { event.stopPropagation(); this.setMarginMode('notes'); });
    }
    // The margin beside the passage, never the column: it tints faintly under the pointer, and a
    // click starts a note there. No + (author, 2026-12-13).
    const add = el.createEl('button', { cls: 'inversion-margin-add' });
    add.createSpan({ cls: 'inversion-hidden-name', text: 'Add a note' });
    add.addEventListener('click', event => {
      event.stopPropagation();
      if (this.marginMode !== 'notes') this.setMarginMode('notes');
      const card = createDiv({ cls: 'inversion-margin-note' });
      margin.append(card);
      el.addClass('has-notes');
      this.editCard(card, null, passage());
      this.refitMargins();
    });
  }

  // ---------- Highlights (author, 2026-12-12) ----------
  // Words selected inside one passage of a reading view; null for anything else.
  selectedPassage() {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || !selection.rangeCount) return null;
    const range = selection.getRangeAt(0);
    // The words as the page reads them: footnote numbers and margin cards left out.
    const copy = range.cloneContents();
    copy.querySelectorAll('sup, .footnote-ref, .inversion-margin, .inversion-note-mark, .inversion-margin-add').forEach(e => e.remove());
    const words = normalizeSpace(copy.textContent);
    if (words.length < 2) return null;
    const at = node => (node instanceof Element ? node : node.parentElement);
    const start = at(range.startContainer), end = at(range.endContainer);
    if (!start || !end || start.closest('.inversion-margin') || end.closest('.inversion-margin')) return null;
    const block = start.closest('.inversion-notable');
    if (!block || block !== end.closest('.inversion-notable') || !block.bookPassage || !block.closest('.markdown-reading-view')) return null;
    return { block, words, range };
  }

  offerSelection() {
    const picked = this.selectedPassage();
    if (!picked) return;
    this.showSelectionBar(picked.range, picked);
  }

  showSelectionBar(anchor, { block, words, highlight }) {
    this.hideSelectionBar();
    const bar = this.selectionBar = document.body.createDiv({ cls: 'inversion-selection-bar' });
    const button = (label, icon, run) => {
      const b = bar.createEl('button', { attr: { type: 'button', 'aria-label': label } });
      setIcon(b, icon);
      b.createSpan({ text: label });
      b.addEventListener('pointerdown', event => event.preventDefault());
      b.addEventListener('click', event => { event.stopPropagation(); this.hideSelectionBar(); void run(); });
    };
    // Marking words is a highlight, and every highlight is a note that may be empty (author, 2026-12-12):
    // a selection offers Highlight and Report; a highlight offers its note and Remove.
    if (highlight) {
      button(highlight.text ? 'Edit note' : 'Add note', 'message-square-plus', () => this.noteOnBlock(block, null, highlight));
      button('Remove', 'eraser', async () => {
        const file = this.app.vault.getAbstractFileByPath(highlight.path);
        try { if (file instanceof TFile) await this.app.fileManager.trashFile(file); }
        catch (error) { new Notice('The highlight could not be removed.'); console.error(TITLE, error); }
      });
    } else {
      button('Highlight', 'highlighter', async () => {
        window.getSelection()?.removeAllRanges();
        try { await this.saveNote({ ...block.bookPassage(), mark: words, highlight: true, text: '' }); }
        catch (error) { new Notice('The highlight could not be saved.'); console.error(TITLE, error); }
      });
      button('Report', 'flag', () => { window.getSelection()?.removeAllRanges(); this.reportError(block, words); });
    }
    const box = anchor.getBoundingClientRect();
    const width = bar.offsetWidth, height = bar.offsetHeight;
    const left = Math.max(8, Math.min(window.innerWidth - width - 8, box.left + box.width / 2 - width / 2));
    const top = box.top - height - 8 > 8 ? box.top - height - 8 : box.bottom + 8;
    bar.style.left = `${left}px`;
    bar.style.top = `${top}px`;
  }

  // Where the words sit (page and nearest heading) and which edition, for an error report.
  async reportsFile(create) {
    const file = this.app.vault.getAbstractFileByPath(REPORTS);
    if (file instanceof TFile || !create) return file instanceof TFile ? file : null;
    const folder = REPORTS.split('/').slice(0, -1).join('/');
    if (!this.app.vault.getAbstractFileByPath(folder)) await this.app.vault.createFolder(folder).catch(() => {});
    return this.app.vault.create(REPORTS, REPORTS_HEAD);
  }

  async openReports() {
    try { await this.openNoteFile((await this.reportsFile(true)).path); }
    catch (error) { new Notice('My Reports could not be opened.'); console.error(TITLE, error); }
  }

  async addReport(report) {
    const file = await this.reportsFile(true);
    const words = report.words.length > 600 ? report.words.slice(0, 600) + '…' : report.words;
    const quote = words.split(/\r?\n/u).map(line => '> ' + line).join('\n');
    const entry = ['', '## ' + report.where, '', quote, '', '*' + report.edition + '*', '', 'Found by: ' + report.found, '', 'What’s wrong: ' + report.issue, ''].join('\n');
    let text = '';
    await this.app.vault.process(file, old => (text = old.replace(/\s*$/u, '\n') + entry));
    await this.openReports();
    // The cursor waits after "What's wrong:" in the entry just added.
    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    if (view && view.file && view.file.path === REPORTS && view.editor) {
      const lines = text.split('\n');
      let line = lines.length - 1;
      while (line > 0 && !lines[line].startsWith('What’s wrong:')) line--;
      view.editor.setCursor({ line, ch: lines[line].length });
      view.editor.focus();
    }
  }

  async sendReports() {
    const file = await this.reportsFile(false);
    const raw = file ? await this.app.vault.read(file) : '';
    if (!this.reportBody(raw)) { new Notice('Nothing to send yet.'); return; }
    const data = (await this.loadData()) || {};
    new SendReportModal(this, data.reportName || '', data.reportCredit === true).open();
  }

  reportBody(raw) {
    const text = raw.startsWith(REPORTS_HEAD) ? raw.slice(REPORTS_HEAD.length) : raw.replace(/^# My Reports[^\n]*\n/u, '');
    return text.trim();
  }

  async mailReports(credit, method = 'email') {
    const file = await this.reportsFile(false);
    const raw = file ? await this.app.vault.read(file) : '';
    const body = this.reportBody(raw);
    if (!body) { new Notice('Nothing to send yet.'); return false; }
    const book = this.bookVersion();
    const edition = [book && 'Book ' + book, 'Obsidian Edition ' + this.manifest.version].filter(Boolean).join(' · ');
    const text = [body, '', '---', 'Edition: ' + edition,
      'Credit: ' + (credit ? credit + ' (list me on the Contributors page)' : 'none')].join('\n');
    const subject = 'Report · ' + edition;
    let copied = false;
    try { await navigator.clipboard.writeText(text); copied = true; } catch (error) { console.error(TITLE, error); }
    if (method === 'copy') { new Notice(copied ? 'Copied.' : 'Copy failed. Select the report text and copy it manually.'); return copied ? { raw } : false; }
    if (method === 'github') {
      const base = 'https://github.com/thinkmischief/inversion-of-greatness-obsidian/issues/new?title=' + encodeURIComponent(subject);
      const link = base + '&body=' + encodeURIComponent(text);
      if (link.length > 1900 && !copied) { new Notice('Copy failed. Your report is still saved.'); return false; }
      window.open(link.length > 1900 ? base : link);
      if (link.length > 1900) new Notice('Paste the copied report into the issue.', 10000);
      return { raw };
    }
    // A long report goes by the clipboard: mail links much past 2,000 characters fail in some email apps.
    let url = 'mailto:' + REPORT_ADDRESS + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
    const long = url.length > 1900;
    if (long && !copied) { new Notice('Copy failed. Your report is still saved.'); return false; }
    if (long) url = 'mailto:' + REPORT_ADDRESS + '?subject=' + encodeURIComponent(subject);
    window.open(url);
    if (long) new Notice('The report is copied. Paste it into the email.', 10000);
    return { raw };
  }

  async markReportsSent(snapshot) {
    const file = await this.reportsFile(false);
    if (!file) return;
    if (!snapshot || snapshot.raw !== await this.app.vault.read(file)) {
      new Notice('The report changed. It stays in My Reports so you can check the new entries.');
      return;
    }
    if (!this.app.vault.getAbstractFileByPath(SENT_REPORTS)) await this.app.vault.createFolder(SENT_REPORTS).catch(() => {});
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    const stamp = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}${pad(d.getMinutes())}`;
    const stem = SENT_REPORTS + '/Report ' + stamp;
    let target = stem + '.md', count = 1;
    while (this.app.vault.getAbstractFileByPath(target)) target = stem + ' (' + (++count) + ').md';
    await this.app.fileManager.renameFile(file, target);
    new Notice('Sent. The next report starts fresh.');
  }

  // Send, at the top of My Reports (author, 2026-12-15).
  reportActions() {
    this.app.workspace.getLeavesOfType('markdown').forEach(leaf => {
      const view = leaf.view;
      if (!(view instanceof MarkdownView)) return;
      const mine = !!(view.file && view.file.path === REPORTS);
      if (mine && !view.inversionSend) {
        view.inversionSend = view.addAction('send', 'Send', () => void this.sendReports());
        view.inversionSend.addClass('inversion-send-report');
        view.inversionSend.createSpan({ text: 'Send' });
      } else if (!mine && view.inversionSend) {
        view.inversionSend.remove();
        view.inversionSend = null;
      }
    });
  }

  reportError(block, words) {
    const passage = block.bookPassage();
    const file = this.app.vault.getAbstractFileByPath(passage.page);
    const page = file instanceof TFile ? file.basename : passage.page;
    const headings = (file instanceof TFile && this.app.metadataCache.getFileCache(file)?.headings) || [];
    const heading = headings.filter(h => h.position.start.line <= passage.line).pop();
    const section = heading ? heading.heading : page;
    const where = heading && heading.heading !== page ? page + ' › ' + heading.heading : page;
    const book = this.bookVersion();
    const edition = [book && 'Book ' + book, 'Obsidian Edition ' + this.manifest.version].filter(Boolean).join(' · ');
    const modal = new Modal(this.app);
    modal.titleEl.setText('What’s wrong?');
    modal.contentEl.addClass('inversion-report');
    const field = modal.contentEl.createEl('textarea', { attr: { rows: '4', placeholder: 'Describe the problem', 'aria-label': 'What’s wrong?' } });
    const label = modal.contentEl.createEl('label');
    const ai = label.createEl('input', { attr: { type: 'checkbox' } });
    label.createSpan({ text: ' An AI found this issue' });
    const row = modal.contentEl.createDiv({ cls: 'modal-button-container' });
    row.createEl('button', { text: 'Cancel' }).onclick = () => modal.close();
    const add = row.createEl('button', { text: 'Add to report', cls: 'mod-cta' });
    add.onclick = async () => {
      if (!field.value.trim()) { field.focus(); return; }
      add.disabled = true;
      try {
        await this.addReport({ words, where, section, edition, issue: field.value.trim(), found: ai.checked ? 'AI' : 'Reader' });
        modal.close();
      } catch (error) { new Notice('Could not add this entry.'); console.error(TITLE, error); add.disabled = false; }
    };
    modal.open();
    field.focus();
  }

  hideSelectionBar() {
    if (this.selectionBar) { this.selectionBar.remove(); this.selectionBar = null; }
  }

  // A margin note on the passage: quoting the selected words, or written onto a highlight.
  noteOnBlock(block, words, highlight) {
    const margin = block.querySelector(':scope > .inversion-margin');
    if (!margin) return;
    if (this.marginMode !== 'notes') this.setMarginMode('notes');
    const shown = highlight && [...margin.querySelectorAll(':scope > .inversion-margin-note')].find(c => c.dataset.note === highlight.path);
    const card = shown || createDiv({ cls: 'inversion-margin-note' });
    if (!shown) margin.append(card);
    block.addClass('has-notes');
    if (highlight) this.editCard(card, highlight);
    else this.editCard(card, null, { ...block.bookPassage(), mark: words });
    this.refitMargins();
  }

  // ---------- The section panel (author, 2026-12-12) ----------
  // The section in view in the reading column: the page and, past its top, the heading scrolled to.
  currentSection() {
    const { workspace } = this.app;
    const pick = leaf => leaf && leaf.view instanceof MarkdownView && leaf.view.file && isNotablePath(leaf.view.file.path) && !leaf.bookNotebookPane;
    let leaf = workspace.getMostRecentLeaf(workspace.rootSplit);
    if (!pick(leaf)) { leaf = null; workspace.iterateRootLeaves(l => { if (!leaf && pick(l)) leaf = l; }); }
    if (!leaf) return null;
    return leaf.view.bookCurrent || { path: leaf.view.file.path, heading: null };
  }

  // What belongs to a section: the results it states or cites, the glossary terms and symbols it
  // uses, the index entries that point to it, and the reader's notes on it, each kind together.
  async sectionThings(section, blocks) {
    const { vault, metadataCache } = this.app;
    const file = vault.getAbstractFileByPath(section.path);
    if (!(file instanceof TFile)) return null;
    const cache = metadataCache.getFileCache(file) || {};
    const lines = (await vault.cachedRead(file)).split(/\r?\n/u);
    let from = 0, to = lines.length;
    const headings = cache.headings || [];
    const at = section.heading ? headings.findIndex(h => h.heading === section.heading) : -1;
    if (at >= 0) {
      from = headings[at].position.start.line;
      const next = headings.slice(at + 1).find(h => h.level <= headings[at].level);
      to = next ? next.position.start.line : lines.length;
    }
    const raw = lines.slice(from, to).filter(line => !/^\[\^[^\]]+\]:/u.test(line)).join('\n');
    const words = ` ${plain(raw).toLowerCase()} `;
    // Symbols: letters (M, p, t) count only inside formulas; signs (□, ◇, ¬) count anywhere.
    const math = [...raw.matchAll(/\$([^$]+)\$/gu)].map(m => texToText(m[1])).join(' ').normalize('NFKC');
    const prose = raw.replace(/\$[^$]+\$/gu, ' ').normalize('NFKC');
    const usesSymbol = sym => math.includes(sym) || (!/^[\p{L}\p{N}]+$/u.test(sym) && prose.includes(sym));
    const linked = new Set();
    const anchors = [];
    for (const link of [...(cache.links || []), ...(cache.embeds || [])]) {
      const line = link.position.start.line;
      if (line < from || line >= to) continue;
      const dest = metadataCache.getFirstLinkpathDest(link.link.split('#')[0], section.path);
      if (dest) linked.add(dest.path);
      if (dest && dest.path === GLOSSARY && link.link.includes('#')) anchors.push(link.link.split('#').slice(1).join('#'));
    }
    const title = file.basename;
    const label = section.heading || title;
    const number = (label.match(/^[\dA-Z]+(?:\.\d+)*/u) || [''])[0];
    const states = b => b.homeSection && number && (b.homeSection === number || (!section.heading && b.homeSection.startsWith(`${number}.`)));
    const results = blocks.filter(b => (inSearchList(b, 'results') ||
      (b.kind === 'reference' && referenceKind(b.path) === 'Argument')) && (linked.has(b.path) || states(b)));
    const here = home => Boolean(home && number && (home === number || (!section.heading && home.startsWith(`${number}.`))));
    const definitions = new Set(results.filter(b => referenceKind(b.path) === 'Definition').map(b => normalize(b.label)));
    const terms = glossaryTermsFor({
      raw, glossary: blocks.filter(b => b.kind === 'glossary'),
      cards: blocks.filter(b => b.kind === 'reference'), linked, anchors, here,
    }).filter(b => !definitions.has(normalize(b.label)));
    const symbols = blocks.filter(b => b.kind === 'symbol' && b.sym && usesSymbol(b.sym));
    // Notes on a page loaded below another carry no line: their passage's words place them.
    const flat = lines.map(line => normalizeSpace(plain(line)));
    const lineOf = n => n.line || Math.max(0, flat.findIndex(line => n.quote && line.includes(normalizeSpace(n.quote).slice(0, 60))));
    const notes = [...(this.notes ? this.notes.values() : [])]
      .filter(n => n.page === section.path && (!section.heading || (lineOf(n) >= from && lineOf(n) < to)))
      .map(n => ({ ...n, kind: 'note' }));
    const footnotes = blocks.filter(b => b.kind === 'footnote' && b.path === section.path && (!section.heading || (b.line >= from && b.line < to)))
      .sort((a, b) => a.number - b.number);
    // The reader's own notes come first, so what they marked on the page leads (author, 2026-12-13).
    const groups = [['Your notes', notes, ''], ['Results', results, 'results'], ['Glossary', terms, 'glossary'], ['Symbols', symbols, 'symbol'],
      ['Footnotes', footnotes, 'footnote']];
    return { label: appendixLabel(label), groups, count: groups.reduce((sum, [, list]) => sum + list.length, 0) };
  }

  // The panel follows the reader: a new section in view redraws it, unless a search is typed.
  sectionChanged() {
    window.clearTimeout(this.sectionRedraw);
    this.sectionRedraw = window.setTimeout(() => {
      this.app.workspace.getLeavesOfType(VIEW).forEach(leaf => {
        const view = leaf.view;
        if (view instanceof SearchView && view.input && !view.input.value.trim() && !view.filter) void view.refresh();
      });
    }, 250);
  }

  // The margin shows the book's footnotes, the reader's notes, or nothing; every open page follows it.
  setNotesOpen(open) { this.setMarginMode(open ? 'notes' : 'off'); }

  // Starting to edit a page empties the margin, so going back to reading starts plain.
  followEditing(view) {
    if (!view.file || isNotebookPage(view.file.path) || typeof view.getMode !== 'function') return;
    const editing = view.getMode() === 'source';
    const started = editing && !view.bookEditing;
    view.bookEditing = editing;
    if (started && this.marginMode && this.marginMode !== 'off') this.setMarginMode('off');
  }

  // A margin button: on, off again, or from editing back to reading with that margin.
  chooseMargin(view, mode, editSwitch) {
    if (view.getMode() === 'source') {
      if (!editSwitch) return;
      editSwitch.click();
      this.setMarginMode(mode);
    } else this.setMarginMode(this.marginMode === mode ? 'off' : mode);
  }

  setMarginMode(mode) {
    this.marginMode = mode;
    this.applyMarginMode();
    void this.saveSettings({ marginMode: mode, notesOpen: mode !== 'off' });
    this.refitMargins();
  }

  applyMarginMode() {
    this.notesOpen = this.marginMode !== 'off';
    document.body.toggleClass('inversion-notes-open', this.notesOpen);
    document.body.toggleClass('inversion-margin-footnotes', this.marginMode === 'footnotes');
    document.body.toggleClass('inversion-margin-mine', this.marginMode === 'notes');
    this.syncMarginSwitches();
  }

  syncMarginSwitches() {
    // Each says what it is, nothing more (author, 2026-12-11).
    const names = { footnotes: 'Footnotes', notes: 'Margin notes' };
    document.querySelectorAll('.inversion-notes-switch').forEach(b => {
      const mode = b.getAttribute('data-mode');
      const on = mode === this.marginMode && !b.closest('.is-editing-page');
      b.toggleClass('is-active', on);
      b.setAttr('aria-pressed', String(on));
      b.setAttr('aria-label', names[mode]);
    });
  }

  // The reader's notes on a page are lettered a, b, c… in the order they sit on it.
  noteLetter(note) {
    const mine = [...this.notes.values()].filter(n => n.page === note.page && !isBareHighlight(n)).sort((a, b) => (a.line - b.line) || a.created.localeCompare(b.created));
    let i = mine.findIndex(n => n.path === note.path);
    if (i < 0) return '•';
    let letter = '';
    do { letter = String.fromCharCode(97 + (i % 26)) + letter; i = Math.floor(i / 26) - 1; } while (i >= 0);
    return letter;
  }

  refitMargins() {
    window.cancelAnimationFrame(this.refitFrame);
    this.refitFrame = window.requestAnimationFrame(() => (this.notesFits || []).forEach(f => f()));
  }

  async openPassage(note) {
    this.pendingFlash = { page: note.page, key: note.key };
    await this.openPage(note.page, note.line);
    // A page already on screen is not drawn again by itself; ask once so the passage can glow.
    window.setTimeout(() => { if (this.pendingFlash) this.redrawPage(note.page); }, 300);
    window.setTimeout(() => { this.pendingFlash = null; }, 3000);
  }

  // A note card: click the text to edit; a small x in the corner deletes it.
  showCard(card, note, open = () => this.editCard(card, note)) {
    card.empty();
    card.removeClass('is-editing');
    card.setAttr('tabindex', '0');
    card.setAttr('aria-label', 'Edit');
    card.createSpan({ cls: 'inversion-footnote-number', text: this.noteLetter(note) });
    // A note is a real Obsidian note (author, 2026-12-12): its links and formatting show in the card,
    // and its links open, so readers can connect notes to the book and to one another.
    // The highlighted words are already on the page, so the margin card holds only the note; the
    // Notebook and the full note keep the words (author, 2026-12-12).
    if (note.path) card.dataset.note = note.path;
    const inMargin = !card.closest('.inversion-notebook-card') && !card.hasClass('inversion-notes-item');
    if (note.mark && !inMargin) card.createDiv({ cls: 'inversion-margin-quote', text: `“${note.mark}”` });
    const body = card.createDiv({ cls: 'inversion-margin-text' });
    if (note.text) void MarkdownRenderer.render(this.app, note.text, body, note.path || '', this);
    else if (!note.highlight) body.setText('(empty note)');
    body.addEventListener('click', event => {
      const link = event.target instanceof Element && event.target.closest('a');
      if (!link) return;
      event.stopPropagation();
      if (!link.hasClass('internal-link')) return;
      event.preventDefault();
      const href = link.getAttr('data-href') || link.getAttr('href') || '';
      const target = this.app.metadataCache.getFirstLinkpathDest(decodeURIComponent(href.split('#')[0]), note.path || '');
      if (target) void this.openIn(isReferencePath(target.path), target, href, note.path || '');
    });
    // A link in a note shows Obsidian's own hover preview (author, 2026-12-14).
    const hoverParent = { hoverPopover: null };
    body.addEventListener('mouseover', event => {
      const link = event.target instanceof Element && event.target.closest('a.internal-link');
      if (!link) return;
      const linktext = link.getAttr('data-href') || link.getAttr('href') || '';
      this.app.workspace.trigger('hover-link', { event, source: 'preview', hoverParent, targetEl: link, linktext, sourcePath: note.path || '' });
    });
    // In the margin, the sticky note beside the trash can pops the note out into a card that stays
    // while the book scrolls (author, 2026-12-20: no split window); a click on the note itself edits it
    // in place (author, 2026-12-13).
    if (inMargin) {
      const edit = card.createEl('button', { cls: 'inversion-note-corner is-open', attr: { 'aria-label': 'Pop out' } });
      setIcon(edit, 'sticky-note');
      edit.addEventListener('click', event => { event.stopPropagation(); if (note.path) this.openNoteCard(note); else open(); });
    }
    // The whole note in Obsidian's own editor: link suggestions, backlinks, the graph. A note in the
    // right panel opens that way from a click anywhere on it, so it carries no icon for it (author, 2026-12-13).
    else if (note.path && !card.hasClass('inversion-notes-item')) {
      const full = card.createEl('button', { cls: 'inversion-note-corner is-open', attr: { 'aria-label': 'Open' } });
      setIcon(full, 'maximize-2');
      full.addEventListener('click', event => { event.stopPropagation(); void this.openNoteFile(note.path); });
    }
    // In the side panel a click edits the note in place; one arrow in the top corner opens the whole
    // note, where it can also be deleted (author, 2026-12-14).
    if (note.path && card.hasClass('inversion-notes-item')) {
      const full = card.createEl('button', { cls: 'inversion-note-corner is-go', attr: { 'aria-label': 'Open' } });
      setIcon(full, 'pencil');
      full.addEventListener('click', event => { event.stopPropagation(); void this.openNoteFile(note.path); });
    }
    const remove = card.hasClass('inversion-notes-item') ? null : card.createEl('button', { cls: 'inversion-note-corner', attr: { 'aria-label': 'Delete' } });
    if (remove) setIcon(remove, 'trash-2');
    // One short question first, so a slip cannot lose the words (author, 2026-12-13).
    remove?.addEventListener('click', event => {
      event.stopPropagation();
      new DeleteNoteModal(this.app, async yes => {
        if (!yes) return;
        const file = this.app.vault.getAbstractFileByPath(note.path);
        try {
          // A highlight keeps its words marked; only its note goes.
          if (note.highlight && note.text) { if (file instanceof TFile) await this.app.vault.modify(file, noteFile({ ...note, text: '' })); }
          else if (file instanceof TFile) await this.app.fileManager.trashFile(file);
        } catch (error) { new Notice('The note could not be deleted.'); console.error(TITLE, error); }
      }).open();
    });
    // A click on a note's words edits it in place, in the margin and the side panel alike; a click on a
    // link follows it, and hovering a link shows its card (author, 2026-12-14).
    card.onclick = open;
    card.onkeydown = event => { if (event.target === card && event.key === 'Enter') { event.preventDefault(); open(); } };
  }

  // Delete from a Notebook square: the same question and the same care as on a margin card.
  deleteNote(note, after) {
    new DeleteNoteModal(this.app, async yes => {
      if (!yes) return;
      const file = this.app.vault.getAbstractFileByPath(note.path);
      try {
        if (note.highlight && note.text) { if (file instanceof TFile) await this.app.vault.modify(file, noteFile({ ...note, text: '' })); }
        else {
          // The pane leaves the note before its file goes, so it never shows a missing file.
          if (after) after();
          if (file instanceof TFile) await this.app.fileManager.trashFile(file);
          return;
        }
      } catch (error) { new Notice('The note could not be deleted.'); console.error(TITLE, error); return; }
      if (after) after();
    }).open();
  }

  // The Notebook's pane: the split beside the book, showing the Notebook or a note opened from it.
  notebookPane() {
    const { workspace } = this.app;
    return workspace.getLeavesOfType(NOTEBOOK_VIEW)[0]
      || workspace.getLeavesOfType('markdown').find(leaf => leaf.bookNotebookPane && leaf.view.file && isNotebookPage(leaf.view.file.path))
      || workspace.getLeavesOfType('canvas').find(leaf => leaf.bookNotebookPane);
  }

  // A note opens in the Notebook's pane, as a real note to write in (links, suggestions, backlinks);
  // its back button returns the pane to the Notebook (author, 2026-12-12).
  async openNoteFile(path) {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof TFile)) { new Notice('This note is no longer in the vault.'); return; }
    const { workspace } = this.app;
    const leaf = this.notebookPane() || this.mainTab();
    this.markNotebookPane(leaf);
    await leaf.openFile(file, isCanvasPath(path) ? { active: true } : { state: { mode: 'source' }, active: true });
    workspace.revealLeaf(leaf);
    this.syncNotebookSwitches();
  }

  // Writing a note: the box grows as the note does, and the words save as they are typed
  // (author, 2026-12-13). The pencil, clicking away or Esc closes it; the x asks first; a note left
  // empty goes away. While it is open its own saves do not redraw the page under the cursor.
  editCard(card, note, passage) {
    card.empty();
    card.addClass('is-editing');
    card.onclick = null;
    card.onkeydown = null;
    card.removeAttribute('aria-label');
    card.createSpan({ cls: 'inversion-footnote-number', text: note ? this.noteLetter(note) : '•' });
    const area = card.createEl('textarea', { cls: 'inversion-note-input', attr: { placeholder: 'Your note', rows: '1' } });
    area.value = note ? note.text : '';
    const grow = () => { area.style.height = 'auto'; area.style.height = `${area.scrollHeight}px`; this.refitMargins(); };
    // The same pencil and x as the resting note, in the same corner (author, 2026-12-13): the
    // pencil keeps the words and opens the whole note in a split, the x deletes it.
    const done = card.createEl('button', { cls: 'inversion-note-corner is-open', attr: { type: 'button', 'aria-label': 'Open' } });
    setIcon(done, 'pencil');
    const drop = card.createEl('button', { cls: 'inversion-note-corner', attr: { type: 'button', 'aria-label': 'Delete' } });
    setIcon(drop, 'x');
    // A note being written for the first time has one button, Save; once saved, it opens or deletes
    // (author, 2026-12-20). The trash can deletes; an X only ever closes.
    setIcon(drop, 'trash-2');
    if (!note && !card.hasClass('inversion-notes-item')) {
      done.removeClass('is-open'); done.addClass('is-save'); done.setAttr('aria-label', 'Save');
      setIcon(done, 'check');
      drop.style.display = 'none';
    }
    // In the side panel, the same single arrow as the resting card, and no x (author, 2026-12-14).
    if (card.hasClass('inversion-notes-item')) {
      done.removeClass('is-open'); done.addClass('is-go'); done.setAttr('aria-label', 'Open');
      setIcon(done, 'arrow-up-right');
      drop.style.display = 'none';
    }
    if (!this.editingNotes) this.editingNotes = new Set();
    let current = note;           // the note as last saved; null until a new note has words
    const created = !note;        // a note made in this box is named and drawn when it closes
    const startText = note ? note.text : '';
    let finished = false;
    let asking = false;
    let timer = 0;
    let saved = null;             // the note's file; a rename on closing moves it, and this follows
    let chain = Promise.resolve();
    if (current && current.path) this.editingNotes.add(current.path);
    const write = text => {
      chain = chain.then(async () => {
        if (current) {
          if (text === current.text) return;
          const file = this.app.vault.getAbstractFileByPath(current.path);
          if (file instanceof TFile) await this.app.vault.modify(file, noteFile({ ...current, text }));
          current = { ...current, text };
          if (this.notes) this.notes.set(current.path, current);
        } else if (text) {
          const { vault } = this.app;
          if (!vault.getAbstractFileByPath(NOTES)) await vault.createFolder(NOTES);
          const path = this.freeNotePath(noteName({ ...passage, text }));
          this.editingNotes.add(path);
          const file = await vault.create(path, noteFile({ ...passage, text, created: new Date().toISOString() }));
          current = parseNote(file.path, await vault.read(file)) || { ...passage, text, path: file.path };
          if (this.notes) this.notes.set(current.path, current);
          card.dataset.note = current.path;
        }
      }).catch(error => { new Notice('The note could not be saved.'); console.error(TITLE, error); });
      return chain;
    };
    const flush = () => { window.clearTimeout(timer); return write(area.value.trim()); };
    const release = () => { if (current && current.path) this.editingNotes.delete(current.path); };
    const close = () => {
      if (current && !isBareHighlight(current)) { if (card.isConnected) this.showCard(card, current); }
      else { const block = card.closest('.inversion-notable'); card.remove(); if (block && !block.querySelector('.inversion-margin-note')) block.removeClass('has-notes'); this.refitMargins(); }
    };
    const finish = async () => {
      if (finished) return;
      finished = true;
      const text = area.value.trim();
      if (text) await flush(); else { window.clearTimeout(timer); await chain; }
      release();
      try {
        const file = current && this.app.vault.getAbstractFileByPath(current.path);
        if (file instanceof TFile) saved = file;
        if (current && !text) {
          // Emptying a highlight's note keeps the highlight; any other emptied note goes.
          if (current.highlight) { if (file instanceof TFile && current.text) await this.app.vault.modify(file, noteFile({ ...current, text: '' })); current = { ...current, text: '' }; }
          else if (file instanceof TFile) { await this.app.fileManager.trashFile(file); current = null; }
        } else if (current && file instanceof TFile && (created || !startText || STAMPED_NOTE.test(file.basename))) {
          await this.nameNote(file, current);
        }
      } catch (error) { new Notice('The note could not be saved.'); console.error(TITLE, error); }
      close();
      if (current && current.page) this.redrawPage(current.page);
    };
    // Pressed before the box loses focus, so neither races the blur.
    done.addEventListener('pointerdown', event => event.preventDefault());
    drop.addEventListener('pointerdown', event => event.preventDefault());
    if (done.hasClass('is-open')) { setIcon(done, 'sticky-note'); done.setAttr('aria-label', 'Pop out'); }
    done.addEventListener('click', async event => {
      event.stopPropagation();
      const saveOnly = done.hasClass('is-save');
      const popOut = done.hasClass('is-open');
      await finish();
      if (saveOnly) return;
      if (!(saved && saved.path && this.app.vault.getAbstractFileByPath(saved.path))) return;
      if (popOut) this.openNoteCard((this.notes && this.notes.get(saved.path)) || current || { path: saved.path });
      else void this.openNoteFile(saved.path);
    });
    const remove = async () => {
      if (finished) return;
      finished = true;
      window.clearTimeout(timer);
      await chain;
      release();
      if (!current) { close(); return; }
      const file = this.app.vault.getAbstractFileByPath(current.path);
      try {
        // A highlight keeps its words marked; only its note goes.
        if (current.highlight) { if (file instanceof TFile) await this.app.vault.modify(file, noteFile({ ...current, text: '' })); }
        else if (file instanceof TFile) await this.app.fileManager.trashFile(file);
      } catch (error) { new Notice('The note could not be deleted.'); console.error(TITLE, error); }
      const page = current.page;
      current = null;
      close();
      if (page) this.redrawPage(page);
    };
    drop.addEventListener('click', event => {
      event.stopPropagation();
      if (finished) return;
      // Nothing written and nothing saved: nothing to lose, so no question.
      if (!current && !area.value.trim()) { void remove(); return; }
      asking = true;
      new DeleteNoteModal(this.app, yes => {
        asking = false;
        if (yes) void remove();
        else window.setTimeout(() => area.focus());
      }).open();
    });
    card.addEventListener('click', event => event.stopPropagation());
    area.addEventListener('input', () => {
      grow();
      window.clearTimeout(timer);
      const text = area.value.trim();
      if (text) timer = window.setTimeout(() => void write(text), 500);
    });
    area.addEventListener('blur', () => { if (!asking) void finish(); });
    area.addEventListener('keydown', event => {
      if (event.key === 'Escape' || (event.key === 'Enter' && (event.ctrlKey || event.metaKey))) { event.preventDefault(); void finish(); }
    });
    window.setTimeout(() => { grow(); area.focus(); area.setSelectionRange(area.value.length, area.value.length); });
  }

  // The notebook opens in a tab beside the page being read, or comes forward if already open.
  // The notebook opens in a split beside the page being read, or comes forward if already open
  // (author, 2026-12-12: split, so notes and the book are side by side).
  async openNotebook() {
    const { workspace } = this.app;
    const pane = this.notebookPane();
    if (pane) {
      if (pane.view.getViewType() !== NOTEBOOK_VIEW) await pane.setViewState({ type: NOTEBOOK_VIEW, active: true });
      workspace.revealLeaf(pane);
      workspace.setActiveLeaf(pane, { focus: true });
      this.syncNotebookSwitches();
      return;
    }
    const leaf = this.mainTab();
    this.markNotebookPane(leaf);
    await leaf.setViewState({ type: NOTEBOOK_VIEW, active: true });
    workspace.revealLeaf(leaf);
    this.syncNotebookSwitches();
  }

  // The Notebook and its notes open in the reading tab itself, as Home and the book do, never in a
  // pane at the side (author, 2026-12-20). The house and the book take the tab back.
  mainTab() {
    return this.readingLeaf();
  }

  // From the ribbon: opens the Notebook, returns to it from an open note or canvas, closes it when it shows.
  async ribbonNotebook() {
    const pane = this.notebookPane();
    if (pane && pane.view.getViewType() !== NOTEBOOK_VIEW) await this.openNotebook();
    else await this.toggleNotebook();
  }

  async toggleNotebook() {
    const pane = this.notebookPane();
    if (!pane) { await this.openNotebook(); return; }
    // Closing the Notebook brings the book back to its tab, at the place last read.
    let place = null;
    try { place = JSON.parse(window.localStorage.getItem('inversion-book-place') || 'null'); } catch (err) { place = null; }
    if (place && this.app.vault.getAbstractFileByPath(place.path)) await this.openPage(place.path, 0, place.heading || '');
    if (this.notebookPane() === pane) pane.detach();
    this.syncNotebookSwitches();
  }

  // The Notebook's pane is remembered by its id, so after a restart a note reopened there still
  // has its button back to the Notebook (author, 2026-12-12).
  markNotebookPane(leaf) {
    leaf.bookNotebookPane = true;
    if (this.notebookLeafId === leaf.id) return;
    this.notebookLeafId = leaf.id;
    void this.saveSettings({ notebookLeafId: leaf.id });
  }

  async restoreNotebookPane() {
    if (this.notebookLeafId === undefined) this.notebookLeafId = ((await this.loadData()) || {}).notebookLeafId;
    const leaf = this.notebookLeafId && this.app.workspace.getLeafById(this.notebookLeafId);
    if (!leaf || !leaf.view) return;
    // After a restart the shared tab may be back on the book.
    const type = leaf.view.getViewType();
    if (!(type === NOTEBOOK_VIEW || type === 'canvas' || (leaf.view instanceof MarkdownView && leaf.view.file && isNotebookPage(leaf.view.file.path)))) return;
    leaf.bookNotebookPane = true;
    if (leaf.view instanceof MarkdownView && leaf.view.file && isNotebookPage(leaf.view.file.path)) this.decorateNote(leaf.view);
    this.syncNotebookSwitches();
  }

  syncNotebookSwitches() {
    const open = Boolean(this.notebookPane());
    document.querySelectorAll('.inversion-notebook-switch').forEach(b => b.toggleClass('is-active', open));
  }

  // Obsidian already displays the filename as the note title.
  saveResultNote(code, hit) {
    const statement = (hit.full || hit.snippet || '').trim();
    const link = `[[${hit.label}|Open result]]`;
    return this.saveOwnNote(`${code} ${hit.label}`, [statement, link].filter(Boolean).join('\n\n'));
  }

  // A note of the reader's own: a plain note in My Notes/, named by them (or by its first words).
  async saveOwnNote(name, text) {
    const { vault } = this.app;
    if (!vault.getAbstractFileByPath(NOTES)) await vault.createFolder(NOTES);
    const clean = cleanNotebookTitle;
    const base = clean(name) || clean(text.split(/\r?\n/u)[0]).split(' ').slice(0, 6).join(' ') || 'Untitled';
    let path = `${NOTES}/${base}.md`;
    for (let n = 2; vault.getAbstractFileByPath(path); n++) path = `${NOTES}/${base} ${n}.md`;
    await vault.create(path, text.trim() ? `${text.trim()}\n` : '');
    return path;
  }

  freeNotePath(base, own = '') {
    const { vault } = this.app;
    let path = `${NOTES}/${base}.md`;
    for (let n = 2; vault.getAbstractFileByPath(path) && path !== own; n++) path = `${NOTES}/${base} ${n}.md`;
    return path;
  }

  // Once, when a note first gets words of its own (or still has a time for a name), it takes its name.
  async nameNote(file, note) {
    const base = noteName(note);
    if (file.basename === base || file.basename.replace(/ \d+$/u, '') === base) return;
    await this.app.fileManager.renameFile(file, this.freeNotePath(base, file.path));
  }

  async renameStampedNotes() {
    for (const note of [...this.notes.values()]) {
      const file = this.app.vault.getAbstractFileByPath(note.path);
      if (file instanceof TFile && STAMPED_NOTE.test(file.basename)) {
        try { await this.nameNote(file, note); } catch (error) { console.error(TITLE, error); }
      }
    }
  }

  async saveNote(note) {
    const { vault } = this.app;
    if (!vault.getAbstractFileByPath(NOTES)) await vault.createFolder(NOTES);
    const now = new Date();
    const file = await vault.create(this.freeNotePath(noteName(note)), noteFile({ ...note, created: now.toISOString() }));
    const parsed = parseNote(file.path, await vault.read(file));
    if (parsed) this.notes.set(file.path, parsed);
    this.redrawPage(note.page);
  }

  // ---------- Reading settings: typeface, text size and theme ----------
  applyReading() {
    const { size, width, face } = this.reading;
    const set = (name, value) => value ? document.body.style.setProperty(name, value) : document.body.style.removeProperty(name);
    set('--book-text-size', size && `${SIZES[sizeStep(size)]}px`);
    set('--file-line-width', width && `${width}px`);
    set('--book-margin-width', this.reading.margin && `${this.reading.margin}px`);
    set('--book-note-scale', this.reading.notes && this.reading.notes !== 1 && String(this.reading.notes));
    set('--book-reading-font', face && (FACES.find(f => f[0] === face) || [])[2]);
    document.body.style.removeProperty('--book-leading');
    const theme = THEMES.find(t => t[0] === this.reading.theme);
    // With none chosen, Procyon in Obsidian's own mode: Procyon Light in light mode (author, 2026-12-20: no first visit lands on Quill).
    if (!theme && document.body.hasClass('theme-light')) { document.body.setAttribute('data-book-theme', 'procyon-paper'); this.syncBand(); return; }
    if (theme) {
      document.body.setAttribute('data-book-theme', theme[0]);
      if (theme[2]) {
        const mode = theme[2] === 'dark' ? 'obsidian' : 'moonstone';
        const app = this.app;
        if (typeof app.getTheme === 'function' && typeof app.changeTheme === 'function') { if (app.getTheme() !== mode) app.changeTheme(mode); }
        else { document.body.toggleClass('theme-dark', theme[2] === 'dark'); document.body.toggleClass('theme-light', theme[2] !== 'dark'); }
      }
    } else document.body.removeAttribute('data-book-theme');
    this.syncBand();
  }

  updateReading(change) {
    Object.assign(this.reading, change);
    this.applyReading();
    // The editor keeps its own line heights; have it measure again at the new size or typeface.
    this.app.workspace.getLeavesOfType('markdown').forEach(({ view }) => view.editor?.cm?.requestMeasure?.());
    window.clearTimeout(this.savingReading);
    this.savingReading = window.setTimeout(() => void this.saveSettings({ reading: this.reading }), 300);
  }

  // The size, one step smaller on the left, larger on the right, the number between.
  buildSizeTray(parent) {
    const size = parent.createDiv({ cls: 'inversion-look-tray is-size' });
    const stepSize = by => {
      const at = sizeStep(this.reading.size || BASE_SIZE);
      this.updateReading({ size: SIZES[Math.max(0, Math.min(SIZES.length - 1, at + by))] });
    };
    for (const [by, icon, label, cls] of [[-1, 'chevron-left', 'Reduce size', 'is-down'], [0], [1, 'chevron-right', 'Enlarge size', 'is-up']]) {
      if (!by) { size.createSpan({ cls: 'inversion-size-current', attr: { 'aria-label': 'Text size', 'aria-live': 'polite' } }); continue; }
      const step = size.createEl('button', { cls: `inversion-look-choice inversion-size-step ${cls}`, attr: { type: 'button', 'aria-label': label } });
      setIcon(step, icon);
      step.addEventListener('click', () => stepSize(by));
    }
  }

  // The notes' size under the text's: the same tray, named, so the two are never mistaken.
  buildNoteSizeTray(parent) {
    const row = parent.createDiv({ cls: 'inversion-note-size' });
    row.createSpan({ cls: 'inversion-note-size-label', text: 'Notes' });
    const tray = row.createDiv({ cls: 'inversion-look-tray is-size is-notes' });
    const stepNotes = by => {
      const at = noteStep(this.reading.notes || 1);
      this.updateReading({ notes: NOTE_SCALES[Math.max(0, Math.min(NOTE_SCALES.length - 1, at + by))] });
    };
    for (const [by, icon, label, cls] of [[-1, 'chevron-left', 'Reduce size', 'is-down'], [0], [1, 'chevron-right', 'Enlarge size', 'is-up']]) {
      if (!by) { tray.createSpan({ cls: 'inversion-size-current is-notes', attr: { 'aria-label': 'Notes size', 'aria-live': 'polite' } }); continue; }
      const step = tray.createEl('button', { cls: `inversion-look-choice inversion-size-step is-notes ${cls}`, attr: { type: 'button', 'aria-label': label } });
      setIcon(step, icon);
      step.addEventListener('click', () => stepNotes(by));
    }
  }

  fillTextMenu(pop, option) {
    // The size heads the Text menu now that the menu opens from the left band (author, 2026-12-20).
    if (!this.reading) this.reading = {};
    this.buildSizeTray(pop);
    this.buildNoteSizeTray(pop);
    const faces = pop.createDiv({ cls: 'inversion-text-faces' });
    for (const [key, name, family] of FACES) {
      const item = option(faces, (this.reading.face || 'book') === key, { face: key === 'book' ? null : key });
      item.createSpan({ text: name }).style.fontFamily = family;
    }
    this.syncBand();
  }

  fillThemeMenu(pop, option) {
    const current = this.currentTheme();
    const modes = pop.createDiv({ cls: 'inversion-text-themes' });
    for (const mode of ['dark', 'light']) {
      const box = modes.createDiv({ cls: `inversion-theme-box is-${mode}` });
      // No Dark and Light headings: the rows show which is which (author, 2026-12-14).
      box.setAttr('aria-label', mode === 'dark' ? 'Dark themes' : 'Light themes');
      // Obsidian's own look heads each column, in its dark or light mode (author, 2026-12-12).
      const own = NATIVE_THEMES[mode];
      const native = option(box, current === own[0], { theme: own[0] });
      native.createSpan({ text: own[1] });
      themePreview(native, own);
      for (const entry of pickerThemes(mode, current)) {
        const item = option(box, current === entry[0], { theme: entry[0] });
        if (entry[0] === 'reach' || entry[0] === 'access') item.setAttribute('aria-label', 'High Contrast ' + mode);
        item.createSpan({ text: entry[1] });
        themePreview(item, entry);
      }
    }
  }

  toggleReadingMenu(button, label, fill) {
    const sameButton = this.readingMenu?.button === button;
    this.closeReadingMenu();
    if (sameButton) return;

    const pop = document.body.createDiv({
      cls: `inversion-theme-pop${label === 'Text' ? ' is-themes is-text is-text-only' : label === 'Theme' ? ' is-themes is-text is-theme-only' : ' is-list'}`,
      attr: { role: 'group', 'aria-label': label },
    });
    const options = [];
    const option = (parent, active, change) => {
      const item = parent.createEl('button', {
        cls: 'inversion-theme-item',
        attr: { type: 'button', 'aria-pressed': String(active) },
      });
      item.toggleClass('is-active', active);
      item.dataset.kind = Object.keys(change)[0];
      // A pick applies at once and the menu stays open, so a reader can try one after another;
      // it closes on a click outside, Escape or a scroll (author, 2026-12-12).
      item.addEventListener('click', () => {
        this.updateReading(change);
        for (const other of options.filter(o => o.dataset.kind === item.dataset.kind)) {
          const picked = other === item;
          other.toggleClass('is-active', picked);
          other.setAttribute('aria-pressed', String(picked));
        }
      });
      options.push(item);
      return item;
    };
    fill(pop, option);
    const at = button.getBoundingClientRect();
    // Opens below the button in the top band; above it only where there is no room below.
    const below = at.bottom + 4;
    pop.style.top = `${below + pop.offsetHeight <= window.innerHeight - 8 ? below : Math.max(8, at.top - pop.offsetHeight - 4)}px`;
    // Centred under its button, kept on screen (author, 2026-12-12).
    const centred = at.left + at.width / 2 - pop.offsetWidth / 2;
    pop.style.left = `${Math.max(8, Math.min(centred, window.innerWidth - pop.offsetWidth - 8))}px`;
    // From the side ribbon it opens beside the icon, level with it.
    if (button.closest('.workspace-ribbon')) {
      pop.style.left = `${at.right + 8}px`;
      pop.style.top = `${Math.max(8, Math.min(at.top, window.innerHeight - pop.offsetHeight - 8))}px`;
    }

    const outside = event => {
      if (!pop.contains(event.target) && !button.contains(event.target)) this.closeReadingMenu();
    };
    const onKey = event => {
      if (event.key === 'Escape') {
        this.closeReadingMenu();
        button.focus({ preventScroll: true });
      } else if ((event.key === 'ArrowUp' || event.key === 'ArrowDown') && pop.contains(event.target)) {
        const position = options.indexOf(document.activeElement);
        const step = event.key === 'ArrowUp' ? -1 : 1;
        event.preventDefault();
        options[(position + step + options.length) % options.length]?.focus({ preventScroll: true });
      }
    };
    const onScroll = event => { if (!pop.contains(event.target)) this.closeReadingMenu(); };
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('scroll', onScroll, true);
    this.readingMenu = {
      button,
      close: () => {
        document.removeEventListener('pointerdown', outside, true);
        document.removeEventListener('keydown', onKey, true);
        document.removeEventListener('scroll', onScroll, true);
        button.setAttribute('aria-expanded', 'false');
        pop.remove();
      },
    };
    button.setAttribute('aria-expanded', 'true');
    (options.find(item => item.classList.contains('is-active')) || options[0])?.focus({ preventScroll: true });
  }

  closeReadingMenu() {
    this.readingMenu?.close();
    this.readingMenu = null;
  }

  // Watch the cycle: a tab of its own where the vault's notes fall together and burst apart.
  // The Companion opens in a split right of the book, never over it; with the Notebook open it takes
  // a tab in the Notebook's pane (author, 2026-12-12). Its pages open in that same pane.
  companionPane() {
    const { workspace } = this.app;
    return workspace.getLeavesOfType(COMPANION_VIEW)[0]
      || workspace.getLeavesOfType('markdown').find(leaf => leaf.bookCompanionPane);
  }

  // A footnote: its number (a click opens the passage that cites it) and its text (author, 2026-12-13).
  drawFootnoteRow(parent, block, component) {
    const row = parent.createDiv({ cls: 'inversion-margin-footnote inversion-footnote-row' });
    const number = row.createEl('button', { cls: 'inversion-footnote-number', text: String(block.number), attr: { 'aria-label': 'Go to citation' } });
    number.addEventListener('click', () => void this.openPage(block.path, block.line));
    void MarkdownRenderer.render(this.app, tidyCitations(block.raw || block.full || ''), row.createDiv({ cls: 'inversion-footnote-text' }), block.path, component);
    return row;
  }

  // The back-matter band: one tab per back-matter page, Notes among them.
  drawBackMatterTabs(header, active) {
    header.querySelectorAll('.inversion-backmatter-tabs').forEach(el => el.remove());
    const tabs = createDiv({ cls: 'inversion-backmatter-tabs', attr: { role: 'tablist' } });
    header.insertBefore(tabs, header.querySelector('.view-actions'));
    for (const [icon, name, path] of BACK_MATTER) {
      if (path !== NOTES_PAGE && !(this.app.vault.getAbstractFileByPath(path) instanceof TFile)) continue;
      const tab = tabs.createEl('button', { cls: 'inversion-backmatter-tab', attr: { role: 'tab', 'aria-label': name, 'aria-selected': String(active === path) } });
      drawIcon(tab, icon);
      tab.toggleClass('is-active', active === path);
      tab.addEventListener('click', () => void (path === NOTES_PAGE ? this.openNotesPage() : this.openPage(path)));
    }
  }

  // Edit on a back-matter or Companion page: the same tile, in the same place, as on the book's pages
  // (author, 2026-12-14).
  placeEditSwitch(view) {
    const header = view.headerEl;
    const edit = view.modeButtonEl || [...header.querySelectorAll('.view-actions .view-action')]
      .find(b => /edit|reading view|current view/i.test(b.getAttribute('aria-label') || ''));
    // Left as Obsidian's own header icon, as on the book's pages (author, 2026-12-14).
    this.keepEditInHeader(header, edit);
  }

  keepEditInHeader(header, edit) {
    header.querySelectorAll('.inversion-note-close, .inversion-note-trash').forEach(el => el.remove());
    if (!edit) return;
    edit.removeClass('inversion-edit-switch', 'inversion-note-mode-hidden');
    const actions = header.querySelector('.view-actions');
    if (actions && !actions.contains(edit)) actions.prepend(edit);
    for (const tray of header.querySelectorAll('.inversion-band-tray.is-edit')) if (!tray.childElementCount) tray.remove();
  }

  // The Companion's pages as tabs, drawn as the back-matter tabs are, with no page title beside
  // them (author, 2026-12-14).
  drawCompanionTabs(header, active, leaf) {
    header.querySelectorAll('.inversion-backmatter-tabs').forEach(el => el.remove());
    header.toggleClass('has-book-crumb', true);
    const tabs = createDiv({ cls: 'inversion-backmatter-tabs is-companion', attr: { role: 'tablist' } });
    header.insertBefore(tabs, header.querySelector('.view-actions'));
    // First the Resources page itself, then the companions (author, 2026-12-14).
    const home = tabs.createEl('button', { cls: 'inversion-backmatter-tab', attr: { role: 'tab', 'aria-label': 'Resources', 'aria-selected': String(!active) } });
    setIcon(home, 'book-marked');
    home.toggleClass('is-active', !active);
    home.addEventListener('click', () => { if (active) void leaf.setViewState({ type: COMPANION_VIEW, active: true }); });
    for (const item of resourceNotes(this.app.vault, this.authorWriting)) {
      const on = item.path === active;
      const tab = tabs.createEl('button', { cls: 'inversion-backmatter-tab', attr: { role: 'tab', 'aria-label': item.label, 'aria-selected': String(on) } });
      setIcon(tab, COMPANION_ICONS[item.label] || 'file-text');
      tab.toggleClass('is-active', on);
      tab.addEventListener('click', () => {
        const file = this.app.vault.getAbstractFileByPath(item.path);
        if (file instanceof TFile) void leaf.openFile(file);
      });
    }
  }

  // The Notes page opens where the other back-matter pages do, in the column beside the book.
  async openNotesPage() {
    try {
      const leaf = await this.ensureReferenceLeaf();
      leaf.containerEl.removeClass('inversion-result-leaf');
      await leaf.setViewState({ type: NOTES_VIEW, active: true });
      this.app.workspace.revealLeaf(leaf);
    } catch (error) { new Notice('The Notes page could not be opened.'); console.error(TITLE, error); }
  }

  async openCompanion() {
    const { workspace } = this.app;
    let leaf = this.companionPane();
    if (!leaf) {
      const notebook = this.notebookPane();
      if (notebook) { workspace.setActiveLeaf(notebook, { focus: false }); leaf = workspace.getLeaf('tab'); }
      else leaf = workspace.createLeafBySplit(this.readingLeaf(false), 'vertical');
      leaf.bookCompanionPane = true;
    }
    if (leaf.view?.getViewType?.() !== COMPANION_VIEW) await leaf.setViewState({ type: COMPANION_VIEW, active: true });
    workspace.revealLeaf(leaf);
    workspace.setActiveLeaf(leaf, { focus: true });
  }

  async openCycle() {
    const leaf = this.app.workspace.getLeaf('tab');
    await leaf.setViewState({ type: CYCLE_VIEW, active: true });
    this.app.workspace.revealLeaf(leaf);
  }

  // With no theme chosen, the theme for Obsidian's current mode is the one in use.
  currentTheme() {
    return this.reading.theme || (document.body.hasClass('theme-light') ? 'procyon-paper' : 'procyon-dark');
  }

  syncBand() {
    const step = sizeStep(this.reading.size || BASE_SIZE);
    const face = this.reading.face || 'book';
    document.querySelectorAll('.inversion-size-current:not(.is-notes)').forEach(b => b.setText(String(SIZES[step])));
    document.querySelectorAll('.inversion-size-step.is-down:not(.is-notes)').forEach(b => { b.disabled = step === 0; });
    document.querySelectorAll('.inversion-size-step.is-up:not(.is-notes)').forEach(b => { b.disabled = step === SIZES.length - 1; });
    const notes = noteStep(this.reading.notes || 1);
    document.querySelectorAll('.inversion-size-current.is-notes').forEach(b => b.setText(`${Math.round(NOTE_SCALES[notes] * 100)}%`));
    document.querySelectorAll('.inversion-size-step.is-notes.is-down').forEach(b => { b.disabled = notes === 0; });
    document.querySelectorAll('.inversion-size-step.is-notes.is-up').forEach(b => { b.disabled = notes === NOTE_SCALES.length - 1; });
    const theme = this.currentTheme();
    const named = FACES.find(f => f[0] === face) || FACES[0];
    document.querySelectorAll('.inversion-face-current').forEach(b => { b.setText(`${named[1]} ▾`); b.style.fontFamily = named[2]; });
    const shown = THEMES.find(t => t[0] === theme) || THEMES[0];
    // The button shows the theme's colours beside its name, so it reads as the theme (author, 2026-12-12).
    document.querySelectorAll('.inversion-theme-current').forEach(b => {
      b.empty();
      b.createSpan({ cls: 'inversion-theme-name', text: shown[1] });
      themeSwatch(b, shown);
      b.createSpan({ cls: 'inversion-theme-caret', text: '▾' });
    });
  }

  // Drag either edge of the column to make it wider or narrower; it stays centred.
  addWidthHandles(view) {
    const host = view.contentEl.querySelector('.markdown-reading-view');
    if (!host || host.querySelector('.inversion-width-handle')) return;
    // Notes sit in a margin column beside the passage when the pane has room, under the passage
    // when not. While the margin holds a note, the column and the margin are centred together,
    // so the page's actual content sits in the middle (author, 2026-12-05).
    const fit = () => {
      const sizer = host.querySelector('.markdown-preview-sizer');
      if (!sizer || !host.isConnected) return;
      const roomy = host.clientWidth - sizer.offsetWidth >= MARGIN_GAP + (this.reading.margin || READING.margin.base) + 48;
      // The page's own notes decide it, not which blocks Obsidian has drawn: it unloads passages
      // as the page scrolls, and the column must not slide back and forth (author, 2026-12-05).
      const page = view.file && view.file.path;
      const filled = this.marginMode === 'footnotes'
        // A drawn footnote card counts as the margin's own, as a drawn note does (author, 2026-12-13: the
        // column moved over for notes but not for footnotes in a narrow pane).
        ? Boolean(host.querySelector('.inversion-margin-footnote')) || Boolean(page && this.pagesWithFootnotes && this.pagesWithFootnotes.has(page))
        : Boolean(host.querySelector('.inversion-margin-note')) || Boolean(page && this.notes && [...this.notes.values()].some(note => note.page === page));
      host.toggleClass('notes-margin', this.notesOpen && roomy);
      host.toggleClass('notes-inline', this.notesOpen && !roomy);
      host.toggleClass('has-margin', this.notesOpen && roomy && filled);
      host.toggleClass('is-roomy', roomy);
      // Margin cards stack: one passage's cards push the next passage's down rather than overlap.
      let floor = -Infinity;
      for (const column of host.querySelectorAll('.inversion-margin')) {
        column.style.marginTop = '';
        if (!(this.notesOpen && roomy)) continue;
        if (![...column.children].some(card => card.matches('.inversion-margin-note, .inversion-margin-footnote') && card.offsetHeight)) continue;
        const box = column.getBoundingClientRect();
        if (box.top < floor + 10) column.style.marginTop = `${floor + 10 - box.top}px`;
        floor = column.getBoundingClientRect().bottom;
      }
      place();
    };
    // The edges sit on the column's own borders, wherever the column is (it moves left while
    // the margin holds a note), so a reader drags the edge itself (author, 2026-12-05).
    const place = () => {
      const sizer = host.querySelector('.markdown-preview-sizer');
      if (!sizer) return;
      const box = host.getBoundingClientRect();
      const col = sizer.getBoundingClientRect();
      for (const handle of host.querySelectorAll(':scope > .inversion-width-handle')) {
        const card = handle.hasClass('is-margin') && host.querySelector('.inversion-margin-note');
        const edge = handle.hasClass('is-margin')
          ? (card ? card.closest('.inversion-margin').getBoundingClientRect().right : col.right + MARGIN_GAP + (this.reading.margin || READING.margin.base))
          : handle.hasClass('is-left') ? col.left : col.right;
        handle.style.left = `${edge - box.left + host.scrollLeft - 6}px`;
      }
    };
    const watch = new ResizeObserver(fit);
    this.registerDomEvent(document.body, 'transitionend', fit);
    this.notesFits = this.notesFits || new Set();
    this.notesFits.add(fit);
    watch.observe(host);
    const sizer = host.querySelector('.markdown-preview-sizer');
    if (sizer) watch.observe(sizer);
    this.register(() => watch.disconnect());
    for (const side of ['left', 'right']) {
      const handle = host.createDiv({ cls: `inversion-width-handle is-${side}`, attr: { 'aria-label': 'Resize' } });
      handle.addEventListener('pointerdown', event => {
        event.preventDefault();
        handle.setPointerCapture(event.pointerId);
        handle.addClass('is-dragging');
        host.addClass('is-resizing');
        const box = host.getBoundingClientRect();
        const sizer = host.querySelector('.markdown-preview-sizer');
        const from = sizer ? sizer.offsetWidth : READING.width.base;
        // The column stays centred (alone or with its margin), so an edge moves half the width change.
        const sign = side === 'left' ? -1 : 1;
        const move = e => { this.updateReading({ width: clampTo(Math.min(from + sign * 2 * (e.clientX - event.clientX), box.width - 24), READING.width) }); place(); };
        const stop = () => {
          handle.removeClass('is-dragging');
          host.removeClass('is-resizing');
          place();
          handle.removeEventListener('pointermove', move);
          handle.removeEventListener('pointerup', stop);
          handle.removeEventListener('pointercancel', stop);
        };
        handle.addEventListener('pointermove', move);
        handle.addEventListener('pointerup', stop);
        handle.addEventListener('pointercancel', stop);
      });
    }
    // The margin's outer edge: wider or narrower note cards. The column stays put while the margin fits, so the edge follows the pointer.
    const edge = host.createDiv({ cls: 'inversion-width-handle is-margin', attr: { 'aria-label': 'Resize' } });
    edge.addEventListener('pointerdown', event => {
      event.preventDefault();
      edge.setPointerCapture(event.pointerId);
      edge.addClass('is-dragging');
      host.addClass('is-resizing');
      const room = host.clientWidth - (host.querySelector('.markdown-preview-sizer') || host).offsetWidth - MARGIN_GAP - 48;
      const from = this.reading.margin || READING.margin.base;
      const move = e => { this.updateReading({ margin: clampTo(Math.min(from + (e.clientX - event.clientX), room), READING.margin) }); fit(); };
      const stop = () => {
        edge.removeClass('is-dragging');
        host.removeClass('is-resizing');
        fit();
        edge.removeEventListener('pointermove', move);
        edge.removeEventListener('pointerup', stop);
        edge.removeEventListener('pointercancel', stop);
      };
      edge.addEventListener('pointermove', move);
      edge.addEventListener('pointerup', stop);
      edge.addEventListener('pointercancel', stop);
    });
    fit();
  }

  drawCrumb(crumb, place, sub) {
    crumb.empty();
    // The book's name starts the trail and goes Home (author, 2026-12-20): the left band has no title.
    const home = homePage(this.app.vault);
    const book = crumb.createEl('a', { cls: 'inversion-crumb-link inversion-crumb-book', text: TITLE });
    book.addEventListener('click', event => {
      event.preventDefault();
      void this.openPage(this.app.vault.getAbstractFileByPath(home) instanceof TFile ? home : CONTENTS);
    });
    const trail = sub ? sub.trail : place.trail;
    trail.forEach((item, i) => {
      crumb.createSpan({ cls: 'inversion-crumb-sep', text: '›' });
      const last = i === trail.length - 1;
      const step = crumb.createEl(last ? 'span' : 'a', { cls: last ? 'inversion-crumb-here' : 'inversion-crumb-link', text: item.label });
      if (!last) step.addEventListener('click', event => { event.preventDefault(); void this.openPage(item.path, 0, item.heading); });
    });
    // No section-note button: notes are added from highlights (author, 2026-12-13).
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
      // After the contents were folded whole, the first scroll opens the path again, even within one section.
      this.app.workspace.getLeavesOfType(CONTENTS_VIEW).forEach(leaf => {
        if (leaf.view.reopenPending && leaf.view.mark) { leaf.view.reopenPending = false; leaf.view.mark(current.path, current.heading); }
      });
      if (current.path === before.path && current.heading === before.heading) return;
      view.bookCurrent = current;
      this.sectionChanged();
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
    if (isReferencePath(start)) {
      const stale = scroller.querySelector(':scope > .inversion-continuation');
      if (stale) { this.endContinuation(stale); stale.remove(); }
      return;
    }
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
        // Nothing more to load: the spacer that called for it shrinks (author, 2026-12-11).
        sentinel.addClass('is-done');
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
      if (this.footnotes && isNotablePath(path)) void this.footnotesFor(path);
      const leaf = isReferencePath(path) ? await this.ensureReferenceLeaf() : this.readingLeaf();
      if (isReferencePath(path)) leaf.containerEl.toggleClass('inversion-result-leaf', RESULT_CARD.test(path));
      if (/\.canvas$/u.test(path)) {
        await leaf.openFile(file, { active: true });
      } else {
        const eState = heading ? { subpath: `#${heading}` } : { line, scroll: line };
        await leaf.openFile(file, { active: !isReferencePath(path), state: { mode: 'preview' }, eState });
      }
    } catch (error) {
      new Notice('This page could not be opened.');
      console.error(TITLE, error);
    }
  }

  index() {
    if (this.bookIndex) return this.bookIndex;
    const { vault } = this.app;
    const build = async () => {
      const labels = await this.preprintLabels;
      const codes = await this.bookCodes;
      const files = vault.getMarkdownFiles().filter(file => isBookFile(file.path));
      const catalogue = await citationCatalogue(vault,this.manifest?.dir);
      const blocks = [];
      for (let i = 0; i < files.length; i += 32) {
        const batch = files.slice(i, i + 32);
        const results = await Promise.all(batch.map(async file => {
          const raw = await vault.cachedRead(file);
          collectBookCitations(catalogue,file,raw);
          return searchBlocks(file.path, file.basename, raw, this.resolveWikiTarget);
        }));
        for (const result of results) {
          for (const block of result) {
            const code = block.kind === 'reference' && labels?.[block.label];
            if (code && PREPRINT_LABEL.test(code)) block.preprintLabel = code;
            else if (block.kind === 'reference') { const own = bookCodeFor(codes, block.label); if (own) block.bookCode = own; }
            // A glossary term that is a numbered definition shows its DEF code like any result row (author, 2026-12-18).
            else if (block.kind === 'glossary') { const own = bookCodeFor(codes, termName(block.label)); if (own.startsWith('DEF ')) block.bookCode = own; }
            else if (block.kind === 'bibliography' && block.ref && catalogue?.links?.has(block.ref)) block.link = catalogue.links.get(block.ref);
            blocks.push(block);
          }
        }
      }
      blocks.citations = finishCitations(catalogue);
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
module.exports.searchModel = { questionPassages, questionMentions, setQuestionLines, paintWords, supportingArguments, labelBoxHeaders, setFormulaLines, isFormulaText, shownLabel, asPreprintLabel, bookCodeFor, bookCodeMap, asBookCode, glossaryTermsFor, buildGraph, wholeChain, dependencyLinks, isFooterLine, splitLink, passageKey, parseNote, noteFile, isReferencePath, searchBlocks, findMatches, searchBook, excerpt, isBookFile, sourceLabel, parseContents, inSearchList, resourceNotes, homePage, contentsPartLabel, decorateDependencyLabels };
