# Content and working-document maintenance

## Sections and references

- `sections/*.md` is the working base, one file per section. Sections 01–02 set up the model; 03 Direction, 04 Discovery, 05 Delivery, and 06 Operating are its four sides. Sections 03–05 are flow stages; 06 operates across them. Sections 07 and 09 are cross-cutting; 08 and 10 are retired. Sections 11–13 cover rollout, risks, and measurement.
- Every side has a block-intro file plus sub-sections: 03 has `03.1`–`03.3`, 04 has `04.1`–`04.3`, 05 has `05.1`–`05.2`, 06 has `06.1`–`06.4`. `sections/00-README.md` is the authoritative index. `sections/CHANGELOG.md` holds the transition maps.
- Cross-reference style: on first mention, use `Section 04.2 (The L3 Spec)`; subsequently use `Section 04.2`. Every section file starts `# Section NN — Title`.
- **Reference trap:** `05.1` and `05.2` were reassigned on 10 August 2026. They now mean Team Design & Boundaries and Engineering Standards & Health; they no longer mean Delivery vs. Release and Deployment ≠ Release. Section 03 was flat between those dates and was split again on 29 August 2026 into `03.1` The Direction Board, `03.2` Outputs & Priority Setting and `03.3` Guardrails & Cadence, so a `Section 03.1` reference written before 10 August 2026 and one written after 29 August 2026 mean different things. Check the transition maps before trusting an older reference.

## Content conventions

- Write all documents, notes, and coaching input in English. Use plain, direct prose.
- `sections/*.md` is the source of truth. Do not edit `inputs/`; it holds source documents. Generated HTML is downstream.
- Keep `target-picture/*.md` traceable to the source deck. Mark inference or extrapolation as such, and do not present deck decisions marked open as settled.
- Add coaching-history entries to `sections/CHANGELOG.md`, grouped by section with newest first. Sections contain current content and a short `## Open` block only.
- Put new plans, analyses, proposals, reviews, and agendas in `working-docs/`, named `TYPE-YYYY-MM[-DD]-topic.md`. Refer to them as `working-docs/<filename>.md`, never by bare filename. Only `README.md`, `AGENTS.md`, and `CLAUDE.md` belong at the repository root.
- Use the `convert-documents-to-markdown` skill for document conversion.
- An `> **Output note (...)**` callout means the Markdown retains traceable detail, while HTML/PDF uses the generalized text stated by the callout. Check for these notes before building.
- **How you write a passage decides how it renders.** The build derives components from the Markdown's shape: a numbered list becomes steps, a run of `- **Label:** body` becomes cards, `> **Title.** body` becomes a callout, `**Receives** … **Hands on** …` becomes the hand-off strip. Read `.ai/visual-output.md` before restructuring a passage, and rebuild afterwards to see what the shape produced. To keep something as plain prose, break the shape.
- `## Open` blocks and `## Sub-sections` tables stay in the section files but do not render in the body — the sub-section index is redrawn inside the block divider. Do not delete them to "clean up" the output.
- After every task, append a concise entry to both memory logs. Keep `.ai/04-memory-active.md` to the most recent 20–40 high-signal entries and move older entries to `.ai/04-memory.md`.