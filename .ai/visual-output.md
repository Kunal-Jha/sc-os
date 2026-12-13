# Visual output

## Source of truth

`assets/mrge-doc.css` is the stylesheet for every HTML and PDF build. It carries the brandbook tokens copied from `inputs/mrge Design System/tokens/*.css` plus the long-form document components. Edit that file and rebuild; never paste CSS into a generated build.

The design system in `inputs/mrge Design System/` is a **slide** system — 1280×720 layouts, React primitives, a deck template. It is authoritative for colour, type, iconography and tone. It has no long-form document components, which is why `assets/mrge-doc.css` exists as its document-side counterpart. Read the design system's `readme.md` and `SKILL.md` before any new visual work.

## Brand rules that bind every build

- Anthracite `#303640` is the ink. Lemon `#E3F966` is the single hero accent — never white text on lemon. Warm gray `#F2F3EA` is the page. Flieder `#7F7CFF` is the secondary accent, used sparingly.
- **Gilroy is the house font.** The design system defaults to Outfit because decks live in Google Slides where Gilroy cannot embed; that constraint does not apply here, so the HTML and PDF builds embed the licensed Gilroy woff2 faces from `assets/fonts/` and fall back to Outfit only if they are missing.
- Flat, gently rounded cards with hairline borders. No gradients, no textures, restrained shadows.
- Sentence case for headings; uppercase with wide tracking only for eyebrow and nav labels. No emoji anywhere.
- Icons: the anthracite line set in the design system's `assets/icons/`, or Lucide, which is the maintained fork of Feather that the brand itself builds on.

`inputs/mrge Design System/SKILL.md` names warm cream as `#F6F4E7`; its own `tokens/colors.css` corrects this to `#F2F3EA` and notes the older value came from the PPTX. The tokens file wins.

## Components

Structural content uses purpose-built components, not raw Markdown tables. In the markdown, opt a block into a component with a directive; the content stays in Markdown and stays diffable, and if a directive is removed the content still renders as prose rather than disappearing.

| Directive | Effect |
|---|---|
| `<!-- mrge:cards cols=2 -->` | The following run of same-level headings becomes a card grid. A heading ending in `— *Critical*` / `*Significant*` gets a severity tag and coloured rule. |
| `<!-- mrge:roles cols=1 level=2 -->` | The following headings become role cards. An italic first line becomes the role's question line; `- **Owns:**` and `- **Does not own:**` runs split on ` · ` into labelled lists. |
| `<!-- mrge:steps -->` | The following ordered list becomes numbered steps. |
| `<!-- mrge:minicards -->` | The following bullet list becomes mini-cards whatever its length — for a list that must look identical across sections. |
| `<!-- mrge:produces -->` | The following bullet list becomes the block's output cards (white, lime edge). Used by the four side entries. |
| `<!-- mrge:box kind=rule title="..." -->` | Wraps the following block in a rule / risk / good callout. |
| `<!-- mrge:include file="partials/x.html" -->` | Inlines a hand-built partial verbatim — for components Markdown cannot express, such as the org chart. |
| `<!-- mrge:diagram name="..." -->` | Names the following ```mermaid block so its pre-rendered SVG can be found. |
| `<!-- mrge:end -->` | Closes a component scope explicitly. Otherwise a scope ends at the next shallower heading or the next directive. |

### What happens without any directive

Most of the density comes from shapes the section markdown already uses. `build/auto.mjs` detects them, so the convention alone is enough — no annotation:

| Markdown shape | Renders as |
|---|---|
| `1. **Title.** body` (a list of 2+) | numbered steps with circular badges |
| `**1. Title.** body` (3+ consecutive paragraphs) | numbered steps |
| `**Title.** body` (3+ consecutive paragraphs) | a card grid |
| `- **✓ Right:** …` / `- **✗ Wrong:** …` | check rows with lime and coral icon discs |
| `- **Label:** body`, `- **Label.** body` or `- **Label**, body` (a run of 3+) | mini-cards |
| `> **Title.** body` | a rule callout box; a *risk*, *anti-*, *broken* or *warning* title makes it a coral risk box |
| `> body` with no bold lead-in | stays a quote |
| any table | `.dt` chrome; fixed layout above seven columns so it cannot overflow the PDF page |
| a table cell holding only `A`, `R`, `C`, `I`, `A/R`, `✗` or `—` | a badge pill |
| a table cell holding only a bolded `Low` / `Medium` / `High` / `Critical` | a severity tag |
| `**front**` / `**back**` / `**both**`, in a table cell or in the legend beside it | an ownership tag |
| a paragraph that is nothing but `A -> B -> C` | a flow chain of pills, first dark, last lemon |
| a two-column table whose second column is only percentages | a 100% share bar with a legend |
| a paragraph shaped `**Receives** … **Hands on** …` | a two-cell hand-off strip, the output cell dark with a lemon label |

Each rule checks the whole shape and falls through to ordinary Markdown when it does not match, so a rule that fails to fire costs styling, never content. Sections whose config carries a `block` entry open with a dark block divider instead of the usual eyebrow and title; its sub-section list is read from the section files themselves, so it cannot name a section that no longer exists.

A `---` in the source is dropped when a heading follows it or when nothing does. Headings and section ends already separate visually, and once `## Open` stopped rendering, every rule that preceded one was left dangling as a stray line. Only a rule genuinely sitting between two prose blocks survives.

If a passage should not pick up a component, break the shape — a sentence between two bold-led paragraphs is enough.

Two of these rules also check the content, not just the shape. A share table with a `Total` row fails the build when the parts do not sum to it, and a partial declaring `mrge:requires` fails when one of its strings has left the markdown. Both exist because a figure that quietly contradicts the text is worse than no figure.

The share bar uses one hue in four steps, darkest first, with the category named beside every swatch. Colour carries magnitude there, not identity — the mrge chart palette does not survive a four-way categorical colour-blindness check (`dataviz` skill, `scripts/validate_palette.js`), and a part-to-whole with named categories does not need it to.

### The four side entries

Sections 03–06 open with a **block cover**, not just a heading: a dark identity card, then the block's outputs as white cards with a lemon edge, then where its authority stops, then a Receives → Hands on strip whose output cell is dark. The three questions are the same on every side and each answer has its own component, so the four entries stay identical whether a side produces two artefacts or six — which a generic card grid cannot do, since it changes shape with the item count.

The identity card carries the same parts in the same order: the block pill, the title, `Owner · <name>`, the lead, and a **Sub-sections** index. That index is read from the section's own `## Sub-sections` table, which is then dropped from the body, so the list exists once rather than twice; a side with no sub-sections says so in the same slot instead of skipping it. The lead's own `**Owner: X.**` opening sentence is stripped, since the divider states the owner one line above.

Keep the four sections structurally parallel. Where one of them uses a heading the others do not, or renders its artefact list differently, that difference shows up immediately — the entry to a block is the most-compared part of the document.

### Long sections

A section with eight or more `##` sub-headings gets a chip index under its lead (`indexThreshold` in `build/config.json`), and every `##` renders as an `h3` with an id so the chips can link to it. Below that threshold an index is clutter; above it the reader has no way to see the shape of what they are in. Sub-headings also carry a hairline rule above them, so they read as dividers rather than as bold text — in a 40,000-character section that is the difference between structure and a wall.

### Working-note blocks

`## Open` blocks stay in the section files and never reach a reader; `## Sub-sections` is dropped from the body because the block divider renders it. `excludeHeadings` in `build/config.json` lists both, from the heading to the next same-level one; `build/check.mjs` verifies they are actually gone, so a broken exclusion cannot publish itself.

Before building a new component, check `.ai/visual-components.md`. Extend what is there; if you build something genuinely new, add its CSS to `assets/mrge-doc.css` and document it there.

## WeasyPrint constraints

The PDF renderer is not a browser. Two rules follow:

- **Never use flexbox for a row of boxes.** WeasyPrint duplicates and misplaces content when a flex row mixes fixed-size and flexible children, and it lays `inline-flex` out as a block, which stretches every pill to full width. Use `display:table` / `table-cell` for rows and `inline-block` for pills. Every component in the stylesheet is built this way for that reason.
- **It runs no JavaScript.** A mermaid diagram rendered client-side is invisible in the PDF, so diagrams are pre-rendered to SVG by `build/diagrams.mjs` and inlined.
