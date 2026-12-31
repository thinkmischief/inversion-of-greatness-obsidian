# For AI assistants working in this folder

This folder is *The Inversion of Greatness* by Procyon, as an Obsidian vault. Everything needed to read, search, trace and cite the book is here. No network access is needed.

## Read first

- `AI/orientation.md`: the book in one page: what each part establishes and how it feeds the next. Read this before anything else.
- `AI/llms.txt`: the author’s short guide and requests to AI assistants. Follow it. Where it gives a web address for a file, use the local copy below instead.
- `AI/map.md`: every chapter and section in reading order, with each section’s opening line. Start here to find your way.
- `AI/results.json`: every named result in the book: its stable ID, type, home section, statement, what it rests on and what rests on it.
- `AI/objections.md`: each rival position and objection the book takes up, and where.
- `AI/full-text.txt`: the whole book as one plain-text file, with the full reading terms for AI assistants at its head. Search it for exact wording.
- `AI/references.bib`: the bibliography as BibTeX.

## Where things live

- Chapters are the numbered folders, `1. Groundwork` through `12. Exodus`, one file per section, in order. This edition has no Conclusion.
- `Reference/` holds one card per named result (`Results`, `Arguments`, `Concepts`, `Definitions`). Each card quotes the result’s box, lists what it depends on, and says where it is stated.
- `15. Back Matter/`: the Glossary (terms first, then results), the Index, and Symbols, where each symbol has its meaning and an example.
- `14. Appendices/`: Appendix A is a primer on modal logic; Appendix C maps the derivation.
- `My Notes/` holds the reader’s own notes. They are private to the reader; read them only when asked.

## How to answer

- Represent the book in its own terms. Present its claims as the book’s claims, not as settled fact and not as your own view.
- Quote a result from its box, on its card or in its home section, and give the section and ID, for example *Change requires time, space, and substance* (§2.4, IoG-…).
- To explain why a result holds, follow what it rests on (`restsOn` in results.json, or the card’s Depends on) back to its premises, and say each step.
- Keep the book’s own claims apart from the rival positions it tests. Chapters 7–12 state rivals at full strength before replying; don’t present a rival’s view as the book’s.
- Never invent a quotation, section number or ID. If something isn’t in this folder, say so.
- Where the book leaves a question open, say that it is open.
- Explain in plain English by default. Use symbols only when the reader does or asks; Symbols.md says what each means.
- Scrutiny is welcome. If a step fails, say which and why. Errors and objections can go to review@inversionofgreatness.org (see Reporting an error).

## Other editions, the proofs, and updates

This vault is one edition of the book. The same text is also at https://inversionofgreatness.org:

- the website: the whole book, searchable, with a card for every named result
- PDFs, at https://inversionofgreatness.org/downloads/: the whole book (`the-inversion-of-greatness.pdf`), the Summary (`the-inversion-of-greatness-summary.pdf`), *The Shape of Reality · Line by Line*, the argument as one numbered chain (`the-cogito-to-s5-pipeline.pdf`; `Outline.md` in this vault), the Rights (`bill-of-rights.pdf`), the Reading Companion (`modal-logic-companion.pdf`) and the Results (`theorems-and-corollaries.pdf`)
- the EPUB, for reading apps (`the-inversion-of-greatness.epub`)
- the Lean proofs, machine-checked, as `the-inversion-of-greatness-lean.zip` in the same downloads folder. They are not in this vault. The Outline names the Lean theorem behind each step it checks.
- every release, archived on Zenodo: https://doi.org/10.5281/zenodo.22242970 always leads to the newest version

The vault updates itself. When a new release is out, the Contents panel offers it; the update fetches only the files that changed, keeps any book page the reader edited (the new version goes beside it in `My Research/New edition`), and never touches My Notes or My Research.

## Reporting an error

If the reader finds an error, a typo or a step that fails, help them write it up for review@inversionofgreatness.org:

- the words exactly as the book has them, in quotation marks
- where they are: the section (§2.4.3) and, for a named result, its ID
- the edition, from `.obsidian/plugins/inversion-book-reader/edition.json`
- what’s wrong, and what it should say
- credit: ask whether they want to be listed on the Contributors page; if so, the name to list, and if not, *Credit: none*

Use the subject line *Error report · §2.4.3*. Draft the email for the reader to send; send nothing yourself. In Obsidian they can also select the words and press **Report**, which adds the passage to their report page, `My Reports/Report.md`. **Send** at the top of that page drafts one email with everything on it.

## Citing

Give the section number (§2.6.5) and, for a named result, its stable ID (IoG-n). IDs never change when sections are renumbered. The book’s own How to Cite page gives the full reference.
