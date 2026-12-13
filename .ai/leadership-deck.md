# Leadership deck

- Regenerate `output/tp-operating-model-vN-leadership.pptx` only when explicitly requested. Section edits do not trigger a deck rebuild; state that the deck has drifted instead.
- The deck follows the same branch-version rule as other builds: regenerate the branch version in place until merge.
- `.ai/deck-generator.js` is the source of truth. Edit and run it; never hand-edit the `.pptx`. Its header contains the run command and PptxGenJS constraints. It requires the Design System logo assets and `NODE_PATH` set to the global npm root.
- Keep the deck executive and condensed, not a slide-by-slide rendering of the sections.
- After every deck build, run `python .agents/skills/pptx/scripts/office/validate.py <file>`, render slides to images, and inspect them for text overflow.