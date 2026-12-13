# Memory Archive Log

Full history. Older entries move here from `.ai/04-memory-active.md`. Append-only — never rewrite or delete past entries. Entries below up to 2026-07-22 are condensed from the former `.ai/01–11-session-summary.md` files (deleted after consolidation); chronological order, oldest first.

---

## 2026-08-03 — Coaching review: documentation ~3× the model; Section 03a trimmed −56% as pilot

- Nils asked for a deep coaching pass on `sections/` aimed at making the model lighter and less complex, validated against external sources. Review written to `COACHING-REVIEW-2026-08-simplification.md`. Headline: 32,758 words for 4 delivery teams, with 60% of it in 03a/03b/04/02 and only 16% in the sections used daily. Six pathologies named — defensive writing that argues instead of instructing; history written twice despite CHANGELOG existing; six anti-complexity meta-mechanisms that are themselves complexity; the weight now producing real defects; the working record and the deliverable fused into one artefact (the five `Output note` callouts are the tell); and the decisive pattern — **every open item to date has been closed by addition, none by removal**, while open item #1 "model too heavy" has carried *Trigger: none set* since inception. Defects confirmed by grep rather than asserted: five dangling `see Notes` refs left behind by the Jul 2026 move to CHANGELOG, a broken internal heading ref in 03a, the Quarterly Direction Meeting length stated three different ways, two typos in live RACI rows, and open item #12 present in the summary table but absent from the numbered list. External check against Cagan (principles over process; the model is deliberately not a framework or playbook), process-debt literature, and the operating-model convention that past ~100 pages a model becomes a manual. **03a executed as the pilot: 6,596 → 2,929 words with zero decisions lost**, every heading name referenced by other sections verified intact by grep, three defects fixed in passing, and the WSJF step folded into Step 3 rather than deleted. My own ~1,200-word target for the section was wrong and was corrected in the review file rather than fudged — rule tables, agendas and RACI-shaped content do not compress and should not; the total target moved from −65% to −60%. Ten recommended cuts *to the model itself* (Tier 2, the L1–L5 taxonomy, WSJF, the monthly Decision Window, Program Ops Area 3, `in Sunsetting`, the 8-question checklist, the Hypothesis principles, the Team Topologies tutorial, the OneCPA seam) were deliberately **not** executed — those are model changes awaiting Nils, and Traceability First forbids a simplification pass silently deleting decisions. Recommended immediate action: run Section 10's own quarterly operating-model review retroactively on the document; it carries the rule *"a review must be able to remove something"* and has never been run. **Sequencing plan added as review Section 6**, with the load-bearing correction to my own earlier advice: decide the model cuts *before* trimming the sections they affect, so 03b is not next despite being the largest remaining file — four open decisions still change its content. **Wave 0 then executed the same day:** five dangling `see Notes` references repointed to specific CHANGELOG blocks with each target verified to contain the referenced content first; two RACI typos and a missing cell delimiter; open item #12 written into the numbered list (it had an owner and trigger in the summary table but its reasoning existed nowhere); Section 13's meeting length aligned to 03a. Also caught and fixed one defect I had introduced myself hours earlier — the 03a trim entry created a duplicate `## Section 03a` heading in CHANGELOG because I appended a new block without checking the section already had one. Post-pass verification: zero dangling refs, zero typos, no duplicate headings, RACI pipe-counts uniform across all 43 rows, and a sweep for the same defect class elsewhere found no further cases. **Wave 2 step 1 then trimmed 00-README from 3,122 to 1,028 words (−67%)**: the file carried its open items twice — an at-a-glance table and a numbered list repeating each with full history — collapsed into one register table with self-contained rows. Item numbers were deliberately left unrenumbered because ten of them carry inbound references from section files, so resolved items keep their row with a one-line outcome rather than being deleted, and every pointer still resolves (verified per number). The prior text went to CHANGELOG **verbatim in a `<details>` block rather than summarised** — the operating rule for this exercise is that trimming relocates rationale and never compresses it, otherwise Traceability First is broken silently. The ~400-word target proved unreachable once the Context block and the two 15-row tables are counted; ~1,000 is the honest floor and was reported as such instead of cutting load-bearing rows to hit the number. **Wave 2 step 2 then trimmed 04-roles 4,503 → 3,003 (−33%)**, cutting only duplication — the VP Product Deputy protocol (in 13 R3), the Program Ops Core Measurement block (in 08 M5) and its Direction Board interface paragraph (in 03a I1–3), and the Cagan exegesis in the trio section — with all nine cards, both tables and every externally-referenced phrase verified intact. The EM load inventory was **kept against the plan** because 00-README #3 and 08 M5 both cite it by name; moving it would have recreated the dangling-reference defect Wave 0 had just cleared. Two open items were surfaced rather than smoothed: Section 08's "three CTO questions" against this section's five, and Area 3 left untouched pending the Wave 1 decision. **v32 was then rebuilt in place — HTML, PDF and one-pager — since the branch is still unmerged, so no v33 was cut.** The build carries the trims: 03a's new provenance block (the previous build had only the footnote line the old Output note prescribed), the CFO seat compacted from five headings to one paragraph, Section 04's five-question Core Measurement block replaced by a version referencing Section 08 Mechanism 5 for the three shared CTO questions, the WSJF step folded so the priorities sequence runs 1–4, and the cover date moved to 3 August 2026. Because the Output notes are now gone from the sections, the build renders the trimmed markdown directly rather than reconstructing a presentable version — which was the purpose of the trims. Both PDFs render as exactly one page and every load-bearing string was verified in the HTML and in extracted PDF text. **One defect was introduced and caught during the build, and it is the durable lesson: a first-match string replace on a shared CSS class is unsafe in this document.** Renumbering the WSJF badge with a document-wide first-match rewrote Section 02's Five Structural Decisions sequence to 1,2,3,4,4 while leaving the priorities block at 1,2,3,5; it surfaced only by diffing every `.steps` badge sequence against a pre-edit backup, not by re-reading the changed region. Take a backup before scripted HTML edits and diff structurally afterwards. Two recurring build facts were confirmed again: the cover Date field never updates itself and was six days stale, and `h4.label` uppercases via CSS so PDF text extraction yields "T HE CFO SEAT", which makes case-sensitive probes report false mismatches. The known `L1/L2` badge overflow in Section 09 remains present and was reported rather than fixed, being out of scope for this rebuild. **A full provenance audit preceded this at Nils's request and produced four findings, all fixed.** Method: diff each pre-trim file against current for attributed quotes, `inputs/` source paths, named authorities and cross-reference targets, then test every dropped token against the entire current section set. The worst finding was a silent regression against a decision this changelog records: a July 2026 audit had restored Cagan's *Two in a Box PM* quote to verbatim after discovering it had been narrowed from "these people" to "the engineers", and the trim paraphrased it away again, leaving the verbatim wording nowhere in the sections. The entrypoint requires that a change contradicting a prior decision be surfaced explicitly rather than silently applied, so this was a process violation and not only a content loss; it was restored together with Cagan's two failure-mode phrases. Second, Section 03a had no verbatim `<details>` archive in the changelog because it was trimmed before that method was settled during the 00-README and 04 passes, leaving ~3,600 words recoverable only from git — archived retroactively so all three trims are symmetric. Third, the Teamperature source path was dropped from 00-README item #15 and existed nowhere else. Fourth, Cagan's "product strategy must be developed with the company's senior leaders" had been lost from both 03a and the changelog. One quote was deliberately not restored — Boone's Huntress line — because the load-bearing facts carry attribution in Section 14 and the wording adds colour rather than traceability; that was logged as a judgement rather than left as a silent gap. **The standing process change: a trim is not done until a provenance token diff has been run against the pre-trim file.** Two of the four findings were self-inflicted and would not have surfaced by re-reading, only by diffing. **The underlying distinction, which Nils caught first, is the more important lesson:** the 03a pass had collapsed the three validation blocks into a single footnote, treating validation-by-authority as pure argument. That removed the fact that the Direction Board *is* a Product Council (Cagan/SVPG 2007, origin credited to Maynard Webb) — which broke a live reference, since Section 03b's Source Attribution states the Cagan lineage note "stays intact (Section 03a)", and left Section 13's New Relic Product Council quotes unanchored for anyone reading 03a alone. Restored in ~110 words rather than the original ~560, including Cagan's definition because its closing clause "This is not a group to design or build products" is the literal source of the Critical Boundary guardrail. **The rule that follows: provenance and justification are different things and must never be cut in the same pass.** Provenance is a fact — where a mechanism came from, what it is called elsewhere, which sentence a rule derives from — and it is cheap, load-bearing, and frequently the target of cross-references. Justification is the case addressed to a sceptic, and that is what P1 identifies as removable. Sections 03b, 02 and 13 all carry attribution blocks and are to be trimmed against this distinction rather than against volume. **The second, lesser lesson is an estimating rule:** three targets in a row were too optimistic (1,200 → 1,700 → actual 3,003) because the model assumed uniform compression. It is not uniform — argumentative prose compresses to about 35%, while rule tables, ownership lists, agendas and RACI-shaped content do not compress at all and should not. A section's floor is its non-prose mass, so targets belong per block, never per file. Total target revised from −65% through −60% to −50/−55%.

## 2026-07-28 — Full-document audit: 11 findings, first 4 fixed

- Fixed: DoorDash TPM ratio (was 1:50 "target", actually ~1:60–65 observed, reported by The Pragmatic Engineer not DoorDash); Cagan quote restored to its real wording and scope (three constituencies, not just engineers); "Section 02, #3" repointed to 00-README #3 in two places; Section 08's "post-Tech-Lead-split load" reworded. Then fixed C2 (Section 08 made the single source for CapEx-Controlling ownership; README #14 defers to it and tracks only the confirmation and the missing RACI row) and C3 (the "just below SAFe's 5-team floor" argument, broken by the 4+2 team count, rewritten in Sections 06 and 14 to "bottom edge on both dimensions"). Then C1: Section 02 named the governance body four ways because neryun's 22.07 commit reintroduced "Opportunity Board" / "Council" variants a day after the model-wide rename; confirmed as unintended and pulled to Direction Board, with external attributions untouched. Then B1/B2: resolved by securing IT Revolution's public excerpt of the first-edition book text (`08-book-excerpt-first-edition.md`) rather than softening the claims — it backs the functional-silos warning, the technical-stack-layers driver, and the *Software Boundaries or "Fracture Planes"* framing; Section 02's sourcing note corrected since book text is now cited. Finally C4: RACI legend's blanket "exactly one per row" given its carve-out for Date commitments, and the undefined **A/R** symbol (used in five rows) added — legend now covers exactly the seven values the tables use. **All eleven audit findings closed.** v32 then rebuilt **in place** (branch unmerged, so no v33): all corrections landed in HTML, PDF and one-pager, version number unchanged.

## 2026-07-28 — v32 builds

- First build since v31; caught up the Tech Lead removal, PM four-risks reframing, TT source review, the five source-backed additions and the workshop follow-ups. Also caught neryun's 23.07 VP Engineering change, which had never reached v30 or v31. Two Tech Lead leftovers fixed at source in `sections/04-roles.md`. Both PDFs single-page, RACI verified at 10 columns after the column removal.

## 2026-07-23 — Team-workshop follow-ups (9 points)

- Corrected a false claim I had introduced ("4 PMs — one per delivery team"); PM deployment is an open question, now item #13. Written: CFO seat detailed in 03a; two levels of Discovery in 03b (qualification before the Board, deep discovery after) with the investment decision attached to the existing Big Rock sign-off rather than a third touchpoint; Weekly Team Delivery Sync properly defined. Nils ruled that the Board decides discovery investment only — Structural Decision #5 untouched and now explicitly protected in 03a. Punkte 4 and 6 were already satisfied. Open items #13 PM deployment, #14 CapEx controlling ownership, #15 Program Ops success measure recorded rather than guessed.

## 2026-07-23 — Five blocks written from the secured TT sources

- S11 accountability stays human (agents execute, never hold the A); S03a Board outputs as self-served artefacts with the PM self-service test; S10 quarterly operating-model review as an agenda item on the Monthly T&P owned by Head of Program Ops, with the "a review must be able to remove something" rule; S06 the flow cost of platform consolidation as an observation point; S12 rollout reframed as a bounded facilitating engagement with four exit criteria and the small-org antipattern named. All citations point at `inputs/team-topologies-sources/` and resolve. Armakuni phrasings deliberately avoided.

## 2026-07-23 — Team Topologies sources secured to `inputs/`

- Seven author-published articles secured to `inputs/team-topologies-sources/` with provenance headers and an index, resolving the traceability gap for second-edition claims without owning the book. Rule written into Section 02: cite the articles, never the book, and no page or chapter references anywhere.

## 2026-07-23 — "OneCPA absorbs capability over time" removed

- The claim (Section 02 twice, 00-README #8) served as the stated reason OneCPA carries two teams. The source deck does not support it: absorption is described as gate-driven, capability-by-capability, "only where it creates real value," with the relevant decisions still pending C-level alignment. Removed, and replaced same session with the is-state reason Nils supplied: **scope** — OneCPA is substantially larger than the other engines in complexity, feature surface and number of services/domains, more than one team can own at a manageable cognitive load; each team owns its own domains. Framed as a cognitive-load decision, with the fracture plane determining where the split falls rather than whether there is one. Yieldkit/digidip legacy hypothesis rejected as history rather than reason.

## 2026-07-23 — Team Topologies audit closed (B3–B5)

- B3: citation notes the 2025 2nd edition while stating only 1st-edition concepts are used (2nd-ed-specific material deliberately not imported); README Validation list gained Team Topologies + Galbraith; platform definition gained the "compelling internal product" framing; Thinnest Viable Platform added as a third named concept; two misleading headings renamed. B4: README Context now states 4 delivery + 2 platform teams and clarifies that "~50 people / 4 teams" means delivery teams. B5: the Berlin shared-frontend-framework fact moved from README #8 into Section 02 and named as a deliberate platform trade-off, bounded by TVP and a displacement stop-signal; framing flagged as editorial, possibly for VP Eng review. Audit fully closed. No build.

## 2026-07-23 — Facilitating named honestly · feature-flag gate to PM · usability/L3-gate rationale

- Section 02's facilitating/enabling rows corrected: the capability exists and runs role-to-team (Head of Program Ops Area 2), not team-to-team; Area 2 in Section 04 gained a bounded-engagement/exit-condition rule (TT's facilitating discipline, applied to a role). Feature Flag Gate ownership moved from Head of Program Ops to PM in Section 05 (exposure decision = value sign-off); RACI registry row deliberately left with HoPO as tracking/hygiene. Section 09 now states why usability sits outside the L3 Spec completeness gate, with a cross-reference in 03b; gate unchanged. No build — v31 in `output/` is stale from the Tech Lead removal onward.

## 2026-07-23 — Tech Lead role dropped; PM = balancer of the four risks

- Source: OneTech POM & Council meeting 23.07; scope limited to the PM/EM/UX theme (Petra's input and TT audit findings B2–B5 parked). Tech Lead role card and RACI column removed — the mechanism survives as EM delegation to an engineer in the team (typically the most senior, Senior or Staff; EM's call; execution delegated, accountability retained). Feasibility validation → EM A/R. PM reframed as balancer of the four product risks, owning value+viability outright and accountable that feasibility (EM) and usability (engaged design capacity) were validated; guard sentence prevents "balancing" from becoming a RACI A. Usability owner = PM, freelancer = capacity, with an engagement trigger. Section 02 decisions #1 and #3 both precised. Revises the v2.2 Tech Lead decision; 00-README #3 adjusted accordingly.

## 2026-07-23 — Team Topologies reference block added to Section 02

- Added a consolidated Team Topologies reference block after Section 02's Org Structure table: two tables (four team types + three interaction modes) plus cognitive-load and fracture-plane concepts. Full four types per Nils; enabling and complicated-subsystem documented as deliberate absences (no speculative trigger). Consolidated rather than added alongside — removed the "Quick definitions" italic block and de-duplicated definition sentences in the following prose, keeping application/justification and Section 04 citations. Logged to CHANGELOG (Section 02). No build. Source: Skelton & Pais (2019).

## 2026-07-03 — Session 1 (founding)

- Project structure set up: `.ai/00-entrypoint.md` as SSOT with thin loaders (CLAUDE/AGENTS/Cursor/Kiro); `inputs/` read-only; `sections/01–11` as editable working base; all source docs converted via markitdown.
- Initial coaching review surfaced 9 findings (model weight, missing Tech Lead, UX gap, VP-Product SPOF, domain expertise, discovery depth, outcome metrics, team topology, prerequisites) → became 00-README's cross-cutting themes.
- Tech Lead role added (resolves EM three-hats overload); all sections translated to English.
- Right-sizing spec started (`.kiro/specs/operating-model-right-sizing`): Product Council kept; CoS + Release Manager consolidated into one Head of TPM; 4-standing-format cadence decided.

## 2026-07-10 — Session 2

- Hybrid Delivery+Release argument externally validated: SAFe RTE team count corrected to 5–12; unverifiable Amazon/Google TPM claim replaced with sourced DoorDash ~1 TPM : 50 engineers.
- Section reorder: Roles → 04, Core Concepts → 05, AdTech → 06 (~26 cross-references fixed).
- Integrated from the 2026 deck: PM/EM ownership-by-activity table, L3 minimum-content checklist + two hard rules, Cohn Definition-of-Ready watch item.
- Builds v8–v11; standing convention set: PDFs as single continuous page (weasyprint binary-search recipe, documented in entrypoint).

## 2026-07-16 — Session 3 (audit fixes)

- Nine audit findings from Nils fixed one at a time, each verified against primary sources: VP Eng R→C on the Go/No-Go row; Simplified Sequence order fixed (EM feasibility before HoPO gate); Council roster-ceiling arithmetic + retire-before-add rule (new Risk 7); "Two Standing Outputs + Bounded Sign-off Decisions" reframe; Tech Lead feasibility R/A wording aligned to Cagan; historical "7→4" cadence claim dropped entirely; spliced Cagan blockquote fixed; Amazon quote re-attributed ("Good intentions don't work. Mechanisms do."); WSJF scale sourcing caveat.
- Builds v19–v22: HTML/CSS org-chart component built (table-layout, not flexbox — weasyprint gotcha), platform-team cards added; MCP detail later simplified to "helping agentic-driven approaches".

## 2026-07-16 — Session 4 (exec decks)

- Exec PPTX decks built per mrge Design System: v1 (12 slides) and v19 (17 slides, aligned to v19 content); `org-structure.svg/.png` asset.
- Section 02 org structure restructured into semantic layout (Engine→Focus→Teams table + platform-team callout) so builds render the branded org chart. Mermaid→PPTX pipeline ruled out (no Chromium in sandbox).

## 2026-07-16 — Session 5 (CTO Council seat)

- CTO seated on the Council. External check: SVPG and New Relic both seat senior technical leaders as full members; a VP-Engineering swap was considered and rejected. After Nils clarified CFO/CRO are equally permanent, CTO folded into a fixed three-seat C-Level Executives row (CFO, CRO, CTO).
- Final roster arithmetic: 7 fixed seats + up to 3 Commercial Industry Experts = 10 (zero buffer). Sections 03/04/13 synced; cross-section sweep found no further contradictions.
- Build v26; caught and fixed a real bug in the entrypoint's weasyprint binary-search recipe (silent clipping — `pdfinfo Pages: 1` alone is not sufficient verification).

## 2026-07-17 — Session 6 (03 split + rename)

- Section 03 split: `03a-direction-board.md` (renamed governance body) + new `03b-product-discovery.md`.
- Model-wide rename Product Council → Direction Board (external quotes and dated Notes left verbatim; compound-term rules, e.g. "Direction Commitment" not "Direction Board Direction Commitment").
- 03a finalised: unified T-shirt scale, two-stage quarterly structure (Quarterly Direction Meeting + Quarterly Product Planning, ~2–3 weeks apart).
- 03b new: Idea Board, Opportunity Assessment Checklist (Wille), Portfolio Kanban + validation lifecycle, Team Discovery Flow, Threshold Rule, anti-stage-gate guardrails, Jira Product Discovery tooling, source attribution. Companion edits in 02/09/10/11/00-README.

## 2026-07-20 — Session 8 (OneCPA dependency map)

- Gil (VP Engineering) supplied the current OneCPA ownership/dependency structure. Section 02 fracture-plane rewritten: Hamburg/Berlin ownership table (front/back/both tags), two-way coupling named as the residual (not a missing diagram).
- Target fix sharpened to end-to-end ownership: Berlin owns the publisher slice incl. Postback + Click out; Hamburg owns program lifecycle, permissions, Ops UI. Remaining dependencies become explicit API contracts in QPW/L3. README Theme #8 updated.

## 2026-07-21 — Session 7 (build v27)

- Build-only: v27 is the first HTML/PDF/one-pager set reflecting the 03a/03b split and the Direction Board rename (12-entry TOC). Sections 12–14 excluded, continuing the v22–v26 pattern.

## 2026-07-21 — Session 9 (build v28)

- Build-only: v28 picked up the OneCPA map (Session 8) and the full Head of Program Ops role rewrite in Section 04 (three areas renamed to Operating Model & Delivery Health / Org Effectiveness & Coaching / CTO Office & Special Projects; five Core Measurement questions).
- Known inconsistency carried forward, not fixed: Section 02's Delivery-Side one-liner and Structural Decision #2 still on the old Program / Release Management / CTO Office framing.

## 2026-07-21 — Session 10 (coaching review)

- Full coaching review vs. Cagan/SVPG, Melissa Perri, Petra Wille (chat-only): HoPO desync across 02/03a/04/08/10; rename incomplete in 12–14; Notes-block bloat named as a structural drift cause; model stiffness vs. Wille's flexibility argument; seven-point simplification proposal.
- One fix actioned: Section 12's four forward-looking "Council" references → "Direction Board" (external quotes and the verbatim source-deck bullet preserved).

## 2026-07-22 — Session 11 (v29/v30 full drift sync)

- Full drift audit across ~10 direct commits, then v29 rebuild: Four Connected Structures (02), Validate-Then-Order flow + output-note consolidations (03a), Discovery Telescoping Flow + Source Attribution Badges diagrams (03b, first render), Incident Management for HoPO (04/08/11), RACI Governance table replaced by four framework rows.
- Flagged, not resolved: "Opportunity Board" / "Product Council" / "Direction Board" triple naming in Section 02; Governance-table row loss (Decision Log / Priority change control / Release Notes) — intentional replacement or editing loss?
- v30 same-day correction: stale Three-Layers block removed from the build; HoPO R→C on two Direction RACI rows. Lessons: drift discovery needs `git log`, not `git status`; check for superseded headings, not just landed content.

## 2026-07-22 — Step 0: Notes histories moved to `sections/CHANGELOG.md`

- Moved all 15 `## Notes & Coaching Input` blocks from `sections/01–14` verbatim to `sections/CHANGELOG.md` (grouped by section, nothing deleted). Section word count: ~40.3k → ~27.7k (CHANGELOG carries ~13.2k).
- Added short `## Open` blocks (unresolved items only) to sections 02, 03a, 03b, 05, 08, 11, 12, 14. Other sections have no open Notes-derived items.
- Replaced the per-session-summary convention in `.ai/00-entrypoint.md` with this memory log (`04-memory-active.md` active + `04-memory.md` archive); prior `0N-session-summary.md` files stay as historical record. Added CHANGELOG + memory rows to the What-lives-where table.
- Context: Step 0 of the approved simplification plan (full restructure 14 → 7 sections pending). Known open blocker before restructure: "Opportunity Board" vs "Direction Board" naming in Section 02 needs Nils's call; contradiction list N1–N7 documented in session (2026-07-22).

## 2026-07-22 — Session summaries consolidated into this archive

- Condensed `.ai/01–11-session-summary.md` into the dated entries above (chronological — note Session 8 predates Session 7) and deleted the original files. Full detail now lives only in git history and `sections/CHANGELOG.md`.

## 2026-08-10 — HoPO de-gating (Wave 1; restructure deferred to Wave 2)

- Nils asked to restructure `sections/` around the Four Connected Structures (four sides after 02), then raised the bigger point mid-discussion: **the HoPO should not be an active gatekeeper** — owns/observes the operating model, helps teams implement it (agile-coach stance). Split into Wave 1 (de-gating, executed) and Wave 2 (restructure, **not started**).
- Decisions: both gates removed (L3 Spec approval + Tier 3 Go/No-Go); L3 approval PM = A, EM A/R feasibility, VP Product = C and line owner of spec quality; Tier 3 PM = A with EM/HoC/VP Data co-signing, VP Product = C, escalation on withheld readiness or non-agreement → VP Product + VP Engineering jointly → CTO; de-gating first in the existing structure; **no build**.
- Two pushbacks changed the outcome: **VP Product = A on Tier 3 rejected** (relocates the gate, reverses Jul 2026 close of 00-README #4, contradicts 04's *Does not own: Release logistics*, rubber-stamp gate); **Scrum Master vocabulary rejected** in favour of **Agile Coach** — and "agile coaching" was already in 04 Area 2, so the change was weight not vocabulary. Nils's split settled it: practice = EM + VP Engineering, help with practice = HoPO.
- Wrote the gate replacement (`From Permission to Visibility`, Section 08) **before removing any gate**: exception signal counted by initiative not person → escalation duty without veto (reusing 13/Risk 6's *"log it, not block it"*) → enforcement in the line. Necessary because 01's *"Mechanisms do"* principle and 12's rollout rationale both rested on those gates.
- Strongest argument was internal: 02 already claims the Team Topologies *enabling* capability runs through this role, and a gatekeeper is the structural opposite. Change made an existing claim true rather than importing an idea.
- Resolved a live contradiction: 07 (*"not for content"*) vs 09 (substance-based rejection right), which 09 defended across three paragraphs. Those collapsed into one watch item with the inverted failure mode — mutual rubber-stamping inside the PM/EM pair.
- Side effect: PM = A at every tier means **tiers became sign-off scope, not a governance staircase**; 07's bottleneck/gate-theatre rationale deleted as obsolete.
- Coach/observer tension written into 04 rather than smoothed: observation applies to the model not the person; reporting is not a gate because the consequence is visibility and escalation (guards against a soft gate via the reporting path).
- Closing grep found a contradiction the plan missed — Section 06 claimed the HoPO *"owns release safety across teams"*; fixed, with a revenue-synchronous justification and a falsification signal (rising Tier 3 incidents).
- Plan correction: 09 got **longer** (1,402 → 1,629 words), not shorter as predicted — de-gating requires writing what replaces the gate and what the role retains.
- Verified: one A per RACI row (Date commitments the only exception), uniform columns, six mechanisms and six `Addresses:` intact, no diagnostics.
- Left open: **#16 role title** (Head of Program *Ops* implies programme control; rename deferred, hits every section + RACI header + all builds); **#15** marked more urgent (no approval throughput left to measure); 04's two pre-existing Open items untouched; **no Tier 2 row in the RACI Release table** (pre-existing, reported).
- **`output/` stale: v32 still shows the HoPO as gatekeeper.** Stated in 00-README and CHANGELOG. Build deferred by Nils.
- Wave 2 blocked on three answers (split 05 or not; write up the thin Delivery Side or just consolidate; L1–L5 ladder in 02 or reference only). Agreed shape: I (01,02) → II four sides (03a · 03b+09 · Delivery · 08+07) → III cross-cutting (roles, concepts, cadence, RACI) → IV context/adoption (06,12,13,14). 09 moves whole to Planning Side. RACI/cadence/L1–L5 must not be split per side. Renumbering is the expensive part (100+ refs, CHANGELOG grouping, 00-README index, one-pager recipe pinned to 14 sections) — use `git mv`.
- Finding worth acting on independently: **the Delivery Side is the weakest-documented of the four sides** — VP Engineering's content is scattered across 02/04/05 with no section of its own.

## 2026-08-10 (same session) — v33 build generated after the de-gating

- Nils asked for a build immediately after Wave 1, so the deferral was lifted. **v33 = HTML + full PDF + one-pager**, scope unchanged (Sections 01-11; 12/13/14 live in a separate document).
- **Derived v33 from v32 by targeted edit, not rebuilt from scratch.** v32 is 169 KB of hand-tuned markup; re-deriving it would have risked far more than it gained. Took a baseline copy to `/tmp` first and diffed structurally afterwards - the lesson from the v32 rebuild, applied deliberately rather than rediscovered.
- **`weasyprint` was gone from this environment** (previously a venv that no longer exists). Reinstalled per the entrypoint, landed 69.0. The binary-search recipe worked unmodified: tightest single-page height 34,877 px, rendered at 34,957 px -> 798 x 26,217.8 pt, 1 page (v32 was 23,946 pt).
- **New verification lesson worth keeping: a plain substring check against `pdftotext` output produces false negatives in this document.** Four strings looked missing from the PDF. All four were extraction artefacts. `.box-title` is uppercase *and letter-spaced*, so "A tier decides who co-signs" extracts as `A T I E R D E C I D E S W H O CO -S I G N S`; the other three were simply wrapped across lines by table/paragraph layout. **Compare with all non-alphanumerics stripped** (`re.sub(r'[^a-z0-9]','',s.lower())`) - that turns 4 false alarms into 0. The entrypoint already documents this class for `h4.label`; it applies to `.box-title` too.
- Same trap in reverse: a squashed search for the stale string "Gate theatre" hit my own *new* text "not stage-gate theatre". **Squashed matching finds real hits and creates new false positives - check the context of every hit either way.**
- Verified: tag balance exact on 14 element types; RACI in the rendered HTML has 41 rows, all 10 cells, exactly one A per data row with Date commitments the only exception; 23 new load-bearing strings present in HTML and PDF text; four regions rasterised at 150 dpi and read back (Sec 07 tier cards, Sec 08's new three-card grid + risk box, Sec 09 L1-L5 steps, Sec 11 Release + Governance tables).
- **The one-pager was the hard part, and the documented fallback was needed.** The condensed RACI had no PM column - unavoidable now, since the PM is Accountable for both new rows - and adding it plus two rows pushed A3 to 2 pages, with only the final Section 11 block (~1,079 of ~9,200 chars) spilling. Followed the recipe's order: tightened wording across ten passages and cut the RACI note 360->315 chars (not enough), then reduced the scale by the smallest step that worked: body 7.5->**7.3pt**, line-height 1.34->**1.31**, table 7.2->**7.0pt**, h2 8.4->**8.2pt**, h3 7.6->**7.4pt**. **The scale in `.ai/00-entrypoint.md` no longer fits this content at column-count 6 - start from the v33 numbers next time.** The condensed RACI is now at its legibility limit; the next added row or column needs a structural change, not another scale drop.
- **Pre-existing L1/L2 badge defect: checked, not assumed.** Rasterised it - in this build it renders tight but legible, not the illegible overlap recorded for v11/v14. Left unchanged (content build, not a CSS pass) and reported.
- 00-README's build-pending banner replaced by a current-build pointer; CHANGELOG gained a `Cross-cutting - v33 build` block.

## 2026-08-10 (same session) — Wave 2: four-block restructure of `sections/`

- **Nils asked for the four-block restructure and explicitly set the coaching review aside for this wave**, after I put the conflict to him: `COACHING-REVIEW-2026-08-simplification.md` proposes a *competing* target architecture (three-layer L1 ≤2,500 words / L2 playbooks / L3 record) and four of its ten model cuts collide with this structure (drop L1–L5 → 04.2 becomes a paragraph; cut Tier 2 → reshapes 06.2; OneCPA seam → `target-picture/` removes the Delivery Side's main material; TT tutorial → shortens 02). Its own sequencing warns that reorganising before trimming is "sorting the bloat into folders". **He chose structure first; recorded in CHANGELOG as an accepted trade-off, and 04.2 / 06.2 / 02 may need a second pass.**
- **Final shape:** 01–02 setup · blocks **03 Direction** (03.1) · **04 Planning** (04.1, 04.2) · **05 Delivery** (05.1, 05.2) · **06 Operating** (06.1, 06.2, 06.3) · cross-cutting **07** Roles, **08** Cadence, **09** RACI · context/adoption **10**–**13**. 15 files became 21. Every number except 01 and 02 changed.
- **Sub-blocks were the unlock.** In the earlier planning rounds I was stuck between splitting cross-cutting sections across sides or duplicating them. Once Nils said sub-blocks were allowed, neither was necessary — material sits *inside* a side as a sub-section. **Generalisable: when a taxonomy forces a bad either/or, check whether the taxonomy is allowed one more level before accepting the trade-off.**
- **Three decisions:** flat dotted filenames + a block-intro file per side (not directories, not one file per block — the Planning Side would have been ~7,100 words); 02 keeps the four overview cards **and** each block gets a working-view intro, with a written division of labour (02 = system view; intro = artefacts, sub-sections, hand-offs, boundary) and **zero sentence overlap, verified in both directions**; references are `Section 04.2 (The L3 Spec)` on first mention per section, bare thereafter.
- **Sequencing that paid off: a pure-rename commit before anything else.** `git mv` for twelve files, verified byte-identical against HEAD (12/12), committed alone as `ce90d4d`. That gives a fallback point before the 253-replacement reference rewrite. **Keep doing this — rename and rewrite must never share a commit.**
- **Task 5 was the risk and I introduced two bugs there, both caught by verification, not by reading.** (1) The lookahead `Section 03a\b(?!\.)` was meant to protect `Section 03.1` but also blocked sentence-final periods, silently leaving six legacy refs (`Section 03a.`, `Section 14.`). Correct form is `(?!\.\d)`. (2) The exact-string SPECIALS pass ran before the naming pass, so four files named the same target twice; and my own hand-written block intros used the comma style `Section 07, Role Definitions` instead of the agreed parentheses. All normalised. **Lesson: a dry run proves the intended edits, not the unintended non-edits — always add an inverse check that the legacy pattern count is zero.**
- **The dangerous ambiguity, handled deliberately:** after renumbering, old `Section 04` (Roles) and new `Section 04` (Planning Side) both exist. Solution was exclusion by file — the four block intros were left out of the automated pass entirely, and 02's new block was guarded by extract/re-insert because that one file legitimately contains both worlds. **Any future renumbering has this same hazard; do not run a blind pass over a file you have already partly rewritten.**
- **One unavoidable content change:** 01-problem's "Sections 03a to 05 clarify … Sections 07 to 10 make it operational" described a reading order that no longer exists. Reworded to the four blocks plus 07–09. Flagged rather than slipped in.
- **Also updated:** CHANGELOG's 13 section headings carry their old number in parentheses so history stays findable; `.ai/00-entrypoint.md` got 8 edits — the `sections/*.md` row now describes the block structure and the reference style, the one-pager badge note covers dotted numbers, and the type-scale recipe is **marked superseded from v33** (body 7.3pt / lh 1.31 / table 7.0pt) with a note that it is at its legibility limit.
- **New register item #17: the Delivery Side has no engineering-ownership content of its own.** It gets 05.1 and 05.2, but VP Engineering's substance — standards, quality bar, team health, capacity, how execution capability is built and measured — lives only on a role card. **I did not write content to balance the table of contents.** The restructure surfaced the gap; #17 records it with the OneCPA-seam collision noted, because that decision changes what material is even available.
- **Left alone on purpose:** old filenames in `.kiro/specs/product-discovery/*` (a completed Jul 2026 spec) and in these memory logs. Rewriting historical records to match a current structure would falsify them.
- Verification totals: 322 references resolve, zero legacy forms across 13 checked patterns, 91 name-bearing refs with zero double-naming, register items 1–17 contiguous with no dangling section pointers, no diagnostics.

## 2026-08-10 (same session) — v34 build: the four-block structure rendered

- **v34 = HTML + full PDF + one-pager**, all three one page where required. Derived from v33 by script rather than by hand, because the surgery was structural: 12 sections had to be **reordered, renumbered and re-titled**, `s05` split into three, and four new block sections inserted.
- **New visual component: `.blockdiv` (block divider) + `.bflow` (hand-off flow)**, both documented in `.ai/visual-components.md`. The divider is a full-width anthracite card with a lime `Block NN` badge, the owner in lime, the working-view lead, and a sub-section table. **It is deliberately the only dark surface in the body besides the cover** — that is what makes the four blocks read as structure rather than as four more sections.
- **Mermaid does not survive into the PDF.** `sections/02-model.md` keeps the diagram as a mermaid fence (source of truth), but weasyprint executes no JavaScript, so the build renders the same flow as a CSS `display:table` component. **Any future diagram in the .md needs a hand-built HTML counterpart for the build.**
- **The trap I walked into and had to fix: after renumbering, old and new `Section NN` coexist in the same document.** Old `Section 04` meant Roles, new `Section 04` means the Planning Side. Fixed by masking every region that already carried new numbering — the TOC, all `.blockdiv` blocks, every `<span class="eyebrow">` and `<h2 class="sec-title">`, and `<title>` — before running the old→new pass, then restoring. **Without the mask, setting the eyebrows before renumbering would have silently remapped `Section 07` (Roles, new) to `Section 06.2`.**
- **Two defects I introduced and caught by rasterising, not by reading.** (1) TOC anchors pointed at `#b03`–`#b06` while the block sections got `id="s03"`–`"s06"` — four dangling links, invisible in the text layer. (2) **All three dissolved concept sections had a duplicated lead**: I wrote a new `.lead` and also kept the body's opening paragraph, which repeated it — 05.2 was fully duplicated. Found by reading back a 150 dpi crop of the Delivery Side. **The .md files were clean; only the HTML was affected, because there the old body was carried over wholesale. Lesson: when a split section gets a new lead in the .md, the build's carried-over body needs the same cut.**
- One legacy ref survived the first pass — `Section 13` (old Risks) — because 12/13/14 were not in my map: those sections are not *in* the build, but they are still *referenced from* it. **Map every target that is referenced, not just every section that is rendered.**
- Verification: tag balance OK across 15 element types; 18 sections / 17 dividers; all 18 TOC anchors resolve and every section has a TOC entry; RACI still 41 rows, all 10 cells, exactly one A except `Date commitments`; 26 load-bearing strings present in the extracted PDF text (whitespace-stripped comparison, as always in this document); full PDF 798 × 28,624 pt on one page, one-pager A3 on one page.
- One-pager: badges renumbered to the new scheme (`03.1`, `04.2`, `06.1`, `06.2`, `05.1/05.2`, `07`, `08`, `09`, `10`) and the Operating-Model block now names the four blocks plus the hand-off chain. **It still fits at the v33 scale (body 7.3pt) — no further reduction needed**, but it remains at the limit.

## 2026-08-10 — Structure fix on `new-section-structure-4-blocks` (Waves 0–4, 6)

Executed `PLAN-2026-08-block-structure-fix.md` — structure only; the simplification review was explicitly out of scope by the user's instruction.

- **Wave 0.** `13-north-star.md` self-reference `Section 13` → `Section 12`. Normalised 12 duplicated headings to `# Section NN — Title` (renumbering fallout).
- **Wave 1.** Rebuilt the Section 02 flow diagram: it drew 06 in series with 03/04/05 and placed the release-decision node inside `subgraph OPS`, contradicting the paragraph beneath it. Now three stage subgraphs + one layer node, release decision inside the Planning lane, dotted visibility/escalation edges into 06. `.bflow` component in `.ai/visual-components.md` rebuilt to match (three `.bflow-col` + one `.bflow-layer`; `.bflow-col.is-ops` removed) with a regression note.
- **Wave 2.** `05.1-delivery-vs-release` + `05.2-deployment-vs-release` + `06.2-release-tiers` + `06.3-release-types` → **`06.2-release-model.md`**. Swept all refs; verified zero remaining `Section 05.x` / `Section 06.3` before creating the new 05.x files (the numbers are re-used for different content — a stale pointer would resolve plausibly and wrongly).
- **Wave 3.** `03-direction-side` + `03.1-direction-board` → **`03-direction-board.md`**; 53 refs `Section 03.1` → `Section 03`. A block with one child is a wrapper.
- **Wave 4.** Team Topologies block + OneCPA seam + "role that doesn't fit a team type" moved out of `02-model.md` → **`05.1-team-design.md`**. Section 02 keeps the org chart only. Four prose refs pointing at Section 02 for that content rewritten by hand.
- **Wave 6.** `00-README`: index rebuilt, **second transition map appended** (kept the first — audit trail), #17 updated to half-resolved, #12 repointed, build banner now says no current build. `.ai/00-entrypoint.md` structure row rewritten + reference-trap warning added.
- **Wave 5 not done.** `05.2-engineering-standards.md` is VP Engineering's to write; deliberately not stubbed. #17 stays open.

**Verified:** zero dangling `Section NN` refs (the only hits are inside the two transition maps, by design); zero dangling file refs outside those maps; 0 table-column mismatches; balanced code fences; de-gating language intact.

**Not done:** no v35 build yet. `sections/` is ahead of every file in `output/`.

**Word count:** 33,421 → 34,421 (+1,000), concentrated in `00-README` (+375, second transition map) and the rewritten block intros. Simplification was out of scope by instruction — but note this is the fourth consecutive net-additive pass, and open item #1 still carries "Trigger: none set".

## 2026-08-10 — v34 withdrawn; v33 stays the reference build

Nils's call: while `new-section-structure-4-blocks` is unmerged, v33 is good enough to point people at, so the defective v34 comes out rather than sitting in `output/` with caveats around it.

- Deleted `output/tp-operating-model-v34.{html,pdf}` and `-v34-onepager.{html,pdf}`.
- `sections/00-README.md` build banner rewritten: v33 is current, **correct on content, old flat numbering** — read it for what the model says, not where things live. v32 and earlier remain unusable (pre-de-gating).
- `sections/CHANGELOG.md`: the *v34 build* heading now reads `(WITHDRAWN 10.08.2026)` with the reason; the original entry is kept underneath rather than deleted.
- **The v34 number is retired, not freed.** Next build is **v35**. Reusing 34 would leave the CHANGELOG's *v34 build* entry pointing at different artefacts.

**Note for whoever merges:** `main` currently has no build newer than **v32**, which still shows the Head of Program Ops approving L3 Specs and deciding Tier 3 releases. v33 exists only on this branch. Until the merge, anyone reading from `main` is reading pre-de-gating content — worth saying out loud if the document is shared before then.

## 2026-08-10 — v33 becomes a rolling build on this branch

Nils's call: no version bump per intermediate state while the restructure runs. `main` is on v32, so nothing outside `new-section-structure-4-blocks` depends on v33 being stable — regenerate v33 in place instead.

- **`.ai/00-entrypoint.md`** — added a **scoped exception** under the never-overwrite build convention. Branch-scoped and time-boxed, explicitly not a change to the rule. Two obligations attached: a v33 reference must carry the commit (the filename no longer identifies fixed content), and **at merge the build is cut as `v35` and frozen**, after which normal incrementing resumes.
- `sections/00-README.md` banner and `sections/CHANGELOG.md` v34-withdrawal entry updated to match.
- `v34` stays retired, never reused.

**The trade this accepts:** a version number normally identifies fixed content; on this branch v33 does not — it means "the latest regeneration of `sections/`". Same class of trap as the 05.1/05.2 number re-use, and handled the same way: written down rather than assumed. The original frozen v33 (de-gating, old flat numbering) is recoverable at commit `8e296d2`.

## 2026-08-10 — v33 regenerated from the fixed structure

First build carrying the structure fix. Produced by transforming the withdrawn v34 HTML (recovered from `03e5279`) rather than re-deriving from `sections/`, to keep the hand-built components (org chart, block dividers, step/card/table styling).

**Applied:** new `.bflow` (three stage columns + `.bflow-layer` band; release decision as `.is-decision` in the Planning column, readiness as `.is-return`) · `03` merged flat · `05.1` Team Design (TT + OneCPA moved out of `02`, pointer left behind) · `05.2` Engineering Standards (DRAFT, `box-warn` banner) · `06.2` Release Model assembled from the four old section bodies · TOC, cover version, block-divider sub-lists.

**Defects found in the v34 HTML body that the .md sweep had not touched** — the HTML carries its own compacted prose, so `sections/` being clean did not make the build clean: stale `Section 03.1` (×11), `Section 05.1/05.2/06.3` release refs, `Translates Council direction` (pre-de-gating wording), and two double parentheticals `(The Direction Board) (Direction)` / `(Product Discovery) (Discovery)`. **Lesson for the next build: sweep the HTML separately; it is not a derivative of the .md.**

**Verified:** tag balance matches the v34 baseline · every TOC target resolves and every section is in the TOC · `pdfinfo` = 1 page both artefacts · visually rasterised and read back the diagram, the org chart, 05.1/05.2 and the one-pager.

**Pre-existing defect left unfixed:** the engines row of the org chart clips at the right page edge — identical in v34, so not introduced here. Attempted fix made it worse; recorded in `.ai/visual-components.md` with a warning not to guess at it.

**Also:** the weasyprint binary-search bracket `hi = 32000` no longer brackets the document (needs ~40,600px) — widened to `60000` in `.ai/00-entrypoint.md`.

## 2026-08-10 (same session) — Section 07 EM load inventory: my own Wave 1 residue, corrected

- **Nils asked for a recommendation on the contradiction Section 05.2 had surfaced.** My analysis: it was **a defect, not an open decision** — the ownership map (PM=A, EM=R on Tier 1 release), both of the EM card's own lists, Section 06.2 and 05.2 all already agreed. Exactly one table cell disagreed. He approved fixing it.
- **The row both overstated authority and understated scope.** Old: `Tier 1 release decisions | Per release | Hands-on`. New: `Technical readiness sign-off — every release, every tier | Per release | Sign-off; hands-on where readiness is in doubt`. **The EM's per-release obligation widened with the de-gating even as its authority narrowed** — Tier 1 only → all three tiers. Added a clause to the *honest conclusion* paragraph so the table's own summary says this.
- **Why it was not cosmetic:** the load inventory is cited by name as part of why 00-README #3 ("EM-as-PO shifts the capacity crisis") counts as resolved, and the EM utilisation signal (06.1 M5) reads on it. A wrong row there sits inside a sustainability argument.
- **05.2's open item struck through with a closure note rather than deleted**, so the reasoning stays findable. Its four genuine VP Engineering items are untouched. Also worth separating: 05.2 was **right** not to reach into another section, but the *label* was wrong — filing a typo-class defect as a "contradiction to settle" is how registers silently fill with things that need no decision.
- **Checked for the same class and found none:** the other `Tier 1` hits (06.1 automated calendar entries, 08 notifications) are automation, not authority.
- **THE LESSON, and it is the second instance: when an ownership statement changes, search the same file for that claim in its other formats — table cells, diagrams, badges — not only the prose being edited.** Wave 1 changed the EM's bullet lists and missed a table twelve lines below them in the same file. The cousin is the still-missing Tier 2 row in the ownership map. Both are prose-vs-table desyncs, both survived a grep-based verification pass because I grepped for the *old wording* rather than for the *claim*.

## 2026-08-10 (same session) — Release Tier 2 removed; tier numbering replaced by two named levels

- **Nils asked what to do about the missing Tier 2 RACI row, and the answer was to remove the tier rather than add the row.** Two findings decided it: `Tier 2` appeared **twice in the whole section set, both inside its own definition** (Tier 1 and Tier 3 were wired across a dozen files), and it carried **no accountability of its own** — PM decided, EM co-signed, exactly as at team scope; the only difference was HoPO consulted rather than informed.
- **The load-bearing argument was about format, not volume.** Tier 2's one piece of substance — VP Data or HoC co-signing *"where the change touches their layer"* — is **conditional**, and a RACI cell cannot hold a condition. Any row would have needed a footnote. **A footnote on a RACI row is the tell that the row encodes something the format cannot express.** The condition moved down to the change itself, at either level, which is strictly more precise than a tier label.
- **He pushed back on my first audit and was right.** My initial grep was for the literal `Tier 2` (2 hits) and I nearly recommended on that basis. He said "intensiv alle referenzen prüfen — es taucht in diversen teilen 3 tiers auf". The full inventory: `Tier 1` 10×, `Tier 3` **36×**, plus ~60 generic `tier`/`tiers` in live sections, and 40+ in the build. **Lesson: grep the concept, not the string. A vestigial label can sit inside a heavily-wired vocabulary.**
- **THE RULE THIS TURNED ON, and it is generalisable: a larger sweep with loud failure is safer than a smaller one with silent failure.** Renumbering Tier 3 → Tier 2 was ~79 edits; an overlooked stale `Tier 2` would then have resolved to what used to be Tier 3 — plausible and wrong, the exact class that bit this document at Sections 05.1/05.2. Renaming to *Team Release* / *Cross-Team Release* was ~97 edits but the term "Tier 3" ceases to exist, so any miss is **visibly** stale. Chose the bigger sweep deliberately.
- **A blind sed would have destroyed three things**, which is why the sweep was a curated exact-string list with a PROTECT mask and a dry run: Section 04.1's *"the first / second / third tier of the diagram"* (unrelated word sense), the historical filenames `06.2-release-tiers.md` / `07-tiers.md` / `06.3-release-types.md` in the transition map (audit trail), and 05.2's struck-through quotation of the old row.
- **My own sweep introduced an artefact and the verification caught it:** `"Release tier classification"` → `"Release release-level classification"` in five places, because the pattern matched the tail of a longer phrase. **Added a doubled-word scan (`\b(\w+)\s+\1\b`) across every touched file as a standing post-sweep check** — it found this and nothing else real ("VP Data data-release readiness", CSS values and `box box-rule` are legitimate).
- **Third instance of the prose-vs-compact-view desync**, both in the one-pager: the count claim *"3 Release Tiers"*, and *"Release (defensive, HoPO-owned, risk/safety)"* — pre-de-gating wording that survived July even though the source has said *"Decision: PM per release"* since then. The pattern is now unmistakable: **when prose changes, the tabular and condensed restatements of it lag.** The one-pager is the highest-risk surface for this because it is hand-condensed.
- Also: the entrypoint's tag-padding gotcha cited `TIER 1 · TEAM RELEASE` as its example label; that tag no longer exists, and `CROSS-TEAM RELEASE` is longer, which makes the note *more* relevant. Updated rather than deleted.
- **The coaching review's cut #1 lands as a by-product but not by inheritance.** Its reasoning (*"Tier 1 = no gate, Tier 2 = no gate, Tier 3 = gate"*) is obsolete after the de-gating — no level has a gate. The conclusion survived on different grounds, so this was derived independently. Rest of the review still out of scope.
- Register item #18 opened and closed in the same pass; #17 (Delivery Side has no engineering content) remains open.

## 2026-08-10 — Section 07's pointer to the untracked coaching review removed

`sections/07-roles.md`, Open block, Area 3 pointed at `COACHING-REVIEW-2026-08-simplification.md` — a file that is untracked, so the reference dangles for anyone cloning the branch. Surfaced while planning the Word review copy for Petra Wille: that plan adds the `## Open` blocks back into the reader-facing document (the HTML build strips them), which would have put a pointer to an internal critique document into an external coach's copy — one we had already decided not to send.

**Fix:** the open question is now stated on its own terms — is Area 3 an operating-model structure or a job-description line, given that it is defined as *"ambiguity that does not clearly sit within Product, Engineering, Data, or Cloud"* and Areas 1 and 2 arguably cover the role already. No external document needed to ask it. Owner unchanged (CTO).

**Section files 01–10 are now clean of the reference.** Remaining: `CHANGELOG.md` ×8, memory logs ×4, `PLAN-2026-08-block-structure-fix.md` ×2 — all audit-trail rather than reader-facing, but still dangling. Root cause not fixed: the review file is untracked. Either commit it or accept that the record names a document the repo does not carry.

**General rule this suggests:** an `## Open` block is reader-facing the moment any output includes it. Repo-internal pointers (`00-README #N`, filenames, `inputs/…`) are fine in the working files but must be de-referenced on the way into anything external — see `PLAN-2026-08-word-review-copy-petra.md` §2b, which lists every one of them.

## 2026-08-11 — Word review copy for Petra Wille

`output/tp-operating-model-v33-review-petra.docx` — 88 pages, A4, 26,700 words.

**Composition.** Body prose from `output/tp-operating-model-v33.html` (the compacted render), plus each section's `## Open` block from `sections/*.md`, which the HTML build strips. Scope 01–10. Front matter (five questions, org context, the four changes since July with their arguments, her material in the model, the July reconciliation, the open-items register) and two appendices (glossary, deliberate absences) were written for this document only.

**De-referencing.** Every `## Open` block pointed at repo internals — `00-README #N`, working filenames, `inputs/` paths, `sections/CHANGELOG.md`. Register pointers are **dropped rather than paraphrased**: the register is reproduced in full in the front matter, and paraphrasing produced circular text ("the open OneCPA seam" inside the note about the OneCPA seam). Verified zero occurrences of any internal token in the rendered PDF; the one surviving `03.1` is the back-matter note explaining the renumbering.

**Two build problems worth remembering:**

1. **pandoc's default reference.docx carries `<w:sectPr />` self-closed**, so a regex expecting `<w:sectPr>…</w:sectPr>` silently does nothing and the page setup is ignored — the first build came out US Letter with default margins. Handle both forms.
2. **pandoc leaves docx tables at auto layout with no `tblGrid` at all** for most tables. The 10-column ownership map rendered as two visible columns with the other eight off the page — present in the XML, never drawn. Landscape pages alone did not fix it. A post-processing pass had to synthesise `tblGrid`, sets `tblW` + `tblLayout fixed`, and writes `tcW` on every cell; wide tables (≥8 columns) get the landscape text width. **Check wide tables visually — `pdftotext` shows the columns even when they do not render.**

**Also fixed on the way:** the ✓ example in Section 03 now carries a success measure. Petra proposed it on 23.07, Nils agreed on the call, and it was never implemented — corrected in `sections/` and in the v33 build/PDF before sending rather than confessed afterwards.

**Note on the TOC:** the field is `TOC \o "1-2" \h \z \u`. Word populates it on open; LibreOffice does not, so it looks empty in a `soffice`-converted PDF. Not a defect.

**Still open:** the question list is a proposal and unconfirmed; no deadline is set; `PETRA-JULY-INPUT-RECONCILIATION.md` is still untracked.

## 2026-08-11 — Word review copy rebuilt on the mrge Design System

55 pages (was 88).
> **Removed 11.08.2026.** `build/` and `scripts/` were deleted after the document was delivered — one-off machinery, not something to maintain. The `.docx` in `output/` is the artefact; rebuilding means writing the pipeline again. The three findings below are kept because they are pandoc/OOXML facts, not project code.


**Front matter cut on Nils's instruction:** *For Petra* (the five questions), *Your material in this model*, and the open-items register are out. What remains: cover, org context, the four changes since July with their arguments, and the July reconciliation. **The question list now has no home in the document** — it has to travel in the covering email or come back as a short block.

**Design.** A generated pandoc reference doc carried the styling, built from `inputs/mrge Design System/`: Gilroy throughout, body 9.5pt / 1.1 line, anthracite ink, gray-500 for eyebrow headings (uppercase, letter-spaced, per the brandbook's rule that uppercase is for small labels only), warm-gray `#F2F3EA` table header bands. A4, 5cm right margin for comment balloons.

**Diagrams.** The first version had none — pandoc flattens the CSS components into stray lists. A render step re-rendered the flow diagram and the three org charts through weasyprint with the build's own stylesheet, crops to content, and embeds them as pictures. **The fragment needs an explicit `<meta charset="utf-8">`** or weasyprint reads it as latin-1 and every em-dash becomes mojibake.

**Three failure modes worth remembering, all silent:**

1. **pandoc drops `word/fonts/*.odttf` from a reference doc.** Embedding Gilroy there leaves `fontTable.xml` pointing at relationships that do not exist — the package is well-formed XML and neither Word nor LibreOffice will open it. Font embedding has to happen *after* pandoc, as a post-processing pass on the finished file.
2. **`<w:tblPr>` children are a schema-ordered sequence.** Inserting `tblW` before `tblStyle` produces the same symptom: valid XML, unopenable file. Order is `tblStyle … tblW … tblLayout … tblLook`.
3. **An XML well-formedness check catches neither of the above.** Both were only visible as "source file could not be loaded" from `soffice`. Bisect by rebuilding with pandoc's default reference doc.

**Also:** step badges (`.step-n`) must be folded into the following heading, not replaced in place, or every step renders as a stray "1." on its own line.

## 2026-08-11 — Review copy: equal 2cm side margins

Nils: right margin was oversized, left could come in too, both equal. Now 2cm/2cm on both orientations — portrait text column 17cm, landscape 25.7cm. 49 pages (was 55).

**Four places had to move together**, and they were easy to desync: the reference doc's `pgMar`, the two raw-OOXML `sectPr` blocks (the landscape break for the ownership map and the portrait break before it), the text widths used to size table columns, and the embedded image width. Miss one and tables or diagrams overrun the new column silently.

**The oversized right margin was not needed:** Word puts comment balloons in the margin area and narrows the page view to make room, so commenting works fine at 2cm.

## 2026-08-11 — Cleanup, gap audit, clean rebuild

**Removed:** `build/` and `scripts/` (the one-off Word pipeline), and the `.gitignore` line that had been added for them. Memory entries that referenced those paths were rewritten so they stand on their own — same dangling-pointer problem the coaching review had, caught before it happened this time.

**Two real gaps found by auditing the branch's work against what is committed:**

1. **The ✓-example fix had no CHANGELOG entry.** A content change to Section 03 traceable to named coaching input is exactly what the traceability convention requires be logged. Added, together with a *Word review copy* entry recording what was built, what was cut from it on instruction, and the consequence to carry (the document no longer states what feedback is wanted).
2. **`00-README`'s "Last regenerated" still read 10.08.** Now 11.08.

**Rebuilt:** `-v33.pdf` (40,835px, one page) and `-v33-onepager.pdf` (one A3 page) from the current HTML.

**Audit came back clean** — 16/16 sections in the HTML, TOC complete, no dangling `Section NN` references, no `Tier 1/2/3` outside struck-through resolved entries, RACI at exactly one accountability per row. **Two apparent failures were false positives worth remembering for the next audit:** a naive check counts `A` and `A/R` separately (they are the same accountability), and it flags `Tier` inside resolved strike-throughs where the mention is the point. Only *Date commitments* has no accountability, which is the documented deliberate exception (PM and EM jointly Responsible).

**Held back from committing at Nils's instruction:** `PLAN-2026-08-word-review-copy-petra.md` and `PETRA-JULY-INPUT-RECONCILIATION.md`.

## 2026-08-11 — Tech Lead surfaced again in the Product Trio passage

Nils spotted it by reading. `sections/07-roles.md` cited Cagan's trio — *"PM (value & viability), Product Designer (usability), Tech Lead (feasibility)"* — and only explained two clauses later that two of the three are not staffed here. Inside a section that otherwise lists mrge's roles, that reads as a role list. Fixed by putting the deviation next to the term in both the `.md` and the HTML.

**The generalisable bit:** when a roles section quotes an external framework's role names, the deviation has to sit at the point of mention, not after the sentence. Every other Tech Lead reference in the document already did this; this was the one that deferred it — which is why a grep for "Tech Lead" finds ten legitimate mentions and this one hid among them. A useful check is not "does the term appear" but "does each occurrence carry its own disclaimer".

**Also clarified for the record:** `output/tp-operating-model-v33.html` is **not generated from `sections/`** — there is no generator. It is a hand-maintained, condensed rendering with its own wording, and every content change needs a matching hand-edit there. Only the two PDFs are mechanically derived (weasyprint, from the HTML). That is the structural reason drift keeps appearing between the two, and it is worth deciding at some point whether the HTML should be generated or explicitly declared a separate document.

## 2026-08-11 — Drift audit sections/ ↔ HTML

Six defects, all in the HTML, all invisible to the checks run earlier today: `(03a)` ×3 as the pointer to the Direction Board, a footer describing the pre-restructure section shape, "Sections 01–11" for a build covering 01–10, the footer claiming the build never overwrites a prior version (it does — v33 is the rolling build on this branch), "squad coordination" as vocabulary that exists nowhere in `sections/`, and a 10 August date on cover and footer.

**What worked and what didn't.** Word-count comparison finds nothing — the HTML is a deliberate 71% compaction ranging from 28% (Discovery) to 97% (Direction Board), so a low ratio is a design decision, not a signal. Structural heading comparison produced 22 hits of which all were expected. The two checks that actually found things: **a cell-by-cell RACI diff** (clean — 36 rows identical) and **vocabulary present in one artefact but not the other**, which caught four of the six.

**Keep for next time:** check claims, not text. Quantified counts, ownership pairs, prohibitions, and one-sided vocabulary. And check the footer — it carries build-process claims that no section owns, which is exactly why it went stale unnoticed.

## 2026-08-18: Root README humanized

- Rewrote `README.md` in a plainer, more direct voice. Removed inflated framing, overpacked sentences, and em/en dashes while preserving the operating-model structure, role ownership, team and engine facts, framework references, repository paths, section numbering, and build rules. No section or generated-output files changed.
## 2026-08-18 — Section 01 humanized

- Rewrote `sections/01-problem.md` in plainer, more direct prose without changing the model. Preserved all four structural failures and severity labels, every section reference, the canonical Amazon quote and attribution, and the visibility/escalation boundary that prevents Program Ops or another role from blocking Product and Engineering commitments. Recorded the editorial pass in the existing Section 01 block of `sections/CHANGELOG.md`. `git diff --check` passed; targeted claim and AI-pattern checks passed. Generated outputs were not rebuilt.

- 2026-08-18: Humanized `sections/02-model.md` in file mode. Tightened formulaic phrasing and repeated structures while preserving claims, references, tables, the Mermaid diagram, and the open item.

- 18.08.2026: Humanized `sections/03-direction-board.md` in place. Preserved the section's claims, roles, numbers, references, examples, interfaces and open items; simplified AI-like phrasing and removed em/en dash punctuation. Validation passed for key headings, interfaces, cross-references, dash scan and `git diff --check`.

- 2026-08-18: Humanized the 17 previously untouched section files (04 through 13, excluding retired 08) in place. Preserved claims, structure, citations, tables, links, and required section headings; verified diff whitespace and corrected punctuation artifacts. Existing edits in 00-README, 01-03, and CHANGELOG were left intact.

- 2026-08-18: Normalized `sections/03-direction-board.md` to the standard `# Section NN — Title` opening heading.
- 2026-08-29: Split `03-direction-board.md` (28 KB, the largest section) into `03-direction-side.md` + `03.1-the-board.md` + `03.2-outputs-and-priorities.md` + `03.3-guardrails-and-cadence.md`. **This does not undo Wave 3 above.** Wave 3 merged a *one-child* split on the argument that "a block with one child is a wrapper"; that argument does not apply to three children, and Section 03 was the only side without sub-sections, which made its entry the odd one out against 04/05/06. All prose moved verbatim: 50 of 51 paragraphs over 120 characters are byte-identical, the one exception being the lead, which asserted "it has no sub-sections". Nine cross-references that named a specific part (`Section 03, Composition`, `Interface 3`, `Direction Board Cadence`, `How Quarterly Priorities Get Set`, `Outputs 1-2`) were repointed to the owning sub-section; the ~130 generic `Section 03 (The Direction Board)` references still resolve to the side and were left alone. The retired original is in `sections/_retired/`.

- 2026-08-18: Reviewed section-file language consistency after humanization. Headings are consistent and inflated/sales language is largely gone; remaining follow-up is punctuation and sentence rhythm in several rewritten files, especially comma substitutions that create run-ons.

- 2026-08-18: Polished punctuation and sentence rhythm in Sections 04.2, 05.2, 06.2, 06.3, 11 and 12. Replaced comma-punctuated headings, split run-on sentences, preserved meaning and references, and verified clean diffs.
## 2026-08-24 — Substantive humanizer pass on `sections/`

- Reworked current-model prose rather than applying mechanical dash cleanup. Reviewed all `sections/*.md`; rewrote only the eleven files with real editorial issues: `00-README`, `04.1`, `04.2`, `06.1`–`06.4`, `07`, `11`, `13`, and the `CHANGELOG` orientation text.
- Removed slogan-led and generic openings, forced emphasis, duplicated governance prose, one stale resolved-open-item reference, and historical narration from current-state material. Ownership, decisions, links, citations, tables, draft markers, and open items were preserved.
- Validation: `git diff --check` clean; documented Section heading convention remains intact; canonical `Rocks–Pebbles–Sand` terminology restored in current working prose. Historical CHANGELOG entries were not rewritten.

---
## 2026-08-24 — v35 HTML/PDF rebuilt against 21 commits of drift

- `output/tp-operating-model-v35.html` (and the matching `-v35.pdf`) had not been rebuilt since the `bace66c` build, 21 commits behind by the time of this rebuild: Section 04 renamed Discovery Side, the simplification-execution prose pass across nearly every section, 05.1's OneCPA target-ownership table, 06.1's new Six-Mechanisms summary table and Change Management pointer, 06.4's incident severity/escalation table (new content, not in any prior build), 07/09's condensed line-accountability prose, and the PM/EM activity table + Cagan trio rationale moving to `99-appendix.md` (kept inline in the HTML's Section 07 rather than dropped, since 99 is outside the entrypoint's stated 01–10 build scope and dropping the content would have left a dangling reference for a build-only reader).
- Hand-edited the HTML fragment by fragment against each section's `git diff` since the last build rather than regenerating from scratch, consistent with the 08-11 memory entry's finding that this file has no generator. Caught and fixed two pre-existing footer defects in the process: the cover/footer still said `v35 · main`, and the closing footer claimed "a direct-commit build on `main`" — both wrong, since `git log --oneline origin/main..HEAD` shows v35 has only ever lived on branch `simplification#2`, unmerged. Relabeled `v35 · simplification#2` throughout and corrected `sections/00-README.md`'s build-version callout to match.
- PDF regenerated via the `weasyprint` binary-search recipe (height 47634px, `pdfinfo` confirms `Pages: 1`); rasterized and read back all ~14 vertical segments of the page, not just top/bottom, per the entrypoint's warning that `Pages: 1` alone doesn't prove nothing overflows within the page. No onepager exists for v35 (never built at this version) and none was created, consistent with "second, optional PDF format" and the "never overwrite, generate only" rule; the leadership deck was also left alone, per "regenerate only when explicitly asked."
## 2026-08-24 — Frozen v35 Humanizer output audit

- Audited `output/tp-operating-model-v35.html` for reader-visible AI-writing patterns without changing the frozen build. Five high-confidence findings map to editable sources: Section 04.1's forced "not X, but Y" bridge line; Section 06.1's "not executive slogans" contrast; Section 06.2's inflated "most consequential distinction" lead; Section 06.3's clipped rule slogans; and Section 07's "nine distinct lanes" formula. v35 reflects an older source state: the Section 06.2 lead has already changed in current source, while several other phrases remain candidates for a later source-only pass. Section 06.4 was not touched at Nils's explicit request. Any fix requires a new versioned build; never overwrite v35 on `main`.

## 2026-08-24: VP Engineering review applied and v35 built

- Completed the one-by-one VP Engineering review across Sections 05–09. Agreed: the engineering bar, uneven-adoption handling, quality-bar exception rate, team-health pulse, 30-day EM ramp, dependency-led knowledge transfer, forecast and commitment calibration, method-neutral agile practice, risk-scaled AI controls, the OneCPA target arrangement, release authority, and the engineering-standards RACI row.
- Closed Open Items #17 and #21. Kept implementation gaps open: per-team adoption baselines, OneCPA ownership migration, Hamburg frontend capability, and the canonical internal AI guideline link.
- Built `output/tp-operating-model-v35.html` and the one-page `-v35.pdf` on `main`. PDF size: 798 × 36,115.5pt. Raster review of all changed regions found no layout defects. The v34 leadership deck was not rebuilt and now drifts by design.
## 2026-08-25 — Humanizer pass applied to v36 HTML

- Applied a source-aligned Humanizer pass to the mutable `output/tp-operating-model-v36.html` on branch `simplification#2`, which is not yet frozen on `main`. The HTML is a hand-maintained, compacted derivative rather than an automatically generated file, so v36 and its editable sources were updated together. Removed forced contrasts, slogan-like framing, choppy rule punchlines, and stale rhetorical copy from Sections 01, 02, 03, 04.1, 06.1, 06.2, 06.3, and 07. `sections/06.4-incident-model.md` and v36's complete Section 06.4 block were explicitly left unchanged. Validation passed: `git diff --check`, HTML tag-balance, targeted pattern sweep, markdown diagnostics, and byte-for-byte Section 06.4 integrity against `HEAD`.
## 2026-08-26 — Git skills discovery

- Looked for Git-related agent skills. This workspace already contains `git-commit`, which covers safe, conventional commit creation. For an explicit stage → commit → push → draft-PR workflow, the most credible additional option found was OpenAI's `yeet` skill (`openai/skills`, ~25.2k GitHub stars); it requires `gh` authentication and is intentionally broader/more automated.
## 2026-08-26 — Document-conversion policy switched to the installed skill

- Replaced the active `markitdown` conversion instruction in `.ai/00-entrypoint.md` with the repository's `convert-documents-to-markdown` skill. The legacy `markitdown-output/` directory and historical traceability references remain unchanged; they name existing generated material, not the current conversion tool.


## 2026-08-26 — Removed obsolete skill-installation guidance

- Confirmed the project already contains its working skills under `.agents/skills/` and `.kiro/skills/`, including `pptx`, `pdf`, and `convert-documents-to-markdown`. Removed the redundant `npx skills add` installation recipe from `.ai/00-entrypoint.md`.


## 2026-08-26 — Extracted tool guidance from the Entrypoint

- Moved the full `## Tools` section from `.ai/00-entrypoint.md` to `.ai/tools.md`; the Entrypoint now loads it through `#[[file:.ai/tools.md]]`. This keeps the Entrypoint focused while preserving the tooling guidance as `.ai` SSOT.


## 2026-08-26 — Refined product-coach role

- The Entrypoint now describes an experienced product-leadership coach who favours simple, pragmatic, proven concepts and solutions over unnecessary complexity.


## 2026-08-26 — Added conditional grilling guidance

- The Entrypoint role now directs the coach to use the `grilling` skill when a plan, decision, or operating-model design needs a deliberate stress test before a recommendation.


## 2026-08-26 — Split Entrypoint guidance into task-specific files

- Moved detailed content-maintenance, generated-build, leadership-deck, and visual-output guidance out of `.ai/00-entrypoint.md` into `.ai/content-maintenance.md`, `.ai/build-output.md`, `.ai/leadership-deck.md`, and `.ai/visual-output.md`. The Entrypoint now retains bootstrap rules and task-triggered plain references; `.ai/tools.md` is no longer auto-included. Phase 2 preserved the moved guidance verbatim; shortening and deduplication remain a later step.


## 2026-08-26 — Repaired build-guide tools reference

- Updated `.ai/build-output.md` after the Entrypoint split: the one-pager layout rule now points directly to `.ai/tools.md`, replacing its stale reference to the former inline Tools section.


## 2026-08-26 — Compressed extracted guidance files

- Reduced `.ai/content-maintenance.md`, `.ai/build-output.md`, `.ai/leadership-deck.md`, and `.ai/visual-output.md` to concise, action-oriented rules. Preserved binding requirements, including section-reference safety, source traceability, versioning and collision handling, PDF/deck validation, Design System use, and component reuse. Kept `.ai/tools.md` detailed because it contains executable build recipes and layout gotchas.


## 2026-08-26 — Validated slim Entrypoint architecture

- Completed the final validation of the Entrypoint restructuring. All task-triggered guidance files exist; active guidance has no auto-includes, stale inline-Tools references, obsolete skill-installer instructions, or MarkItDown commands. The required content, build, deck, visual, source-traceability, and memory-log rules remain covered.


## 2026-08-26 — Post-restructure integrity audit found four defects

- Independent reference audit found four verified follow-ups: the deck validator path is wrong; the deck generator hard-codes v34 and writes outside `output/`; compressed Section 04 topology omitted current Section 04.3; and `.ai/tools.md` still says “see Conventions” although that heading no longer exists. No other broken active guidance references or contradictions were found. Fixes require a scoped follow-up.


## 2026-08-26 — Repaired post-restructure audit findings

- Corrected all four integrity-audit defects: canonicalized PPTX validation to `.agents/skills/pptx/scripts/office/validate.py`; made the deck generator require an explicit versioned output path instead of writing hard-coded v34; restored Section 04.3 in the structure guide; and replaced the stale Tools “Conventions” pointer with `.ai/build-output.md`. `node --check` and `git diff --check` pass.


## 2026-08-26 — Sections now explicitly describe the target state

- Added a Context rule: `sections/*.md` describe the intended operating model, not editing history. Put change rationale in `sections/CHANGELOG.md` when needed; retain factual provenance and source references where they substantiate the model.
## 2026-08-26 — Clean final-state operating-model review

- Review-only pass over the 19 final sections and Nexus target-picture deep-dive, excluding working documents, changelog/history, Open items, drafts, supporting material, and appendix.
- Finalisation blockers: contradictory timing of four-risk validation between Sections 03 and 04.1; PM made Accountable for solution design in Section 09 despite Engineering owning technical HOW elsewhere. Further priority gaps: portfolio-state/capacity rules, escalation and architecture decision rights, Product evidence bar, platform-product mechanics, agentic/security operations, and measurable adoption.
- Calibrated verdict: conceptually strong—especially the stages/layer architecture, deployment-vs-release, outcome validation, forecast-vs-commitment, lean cadence, and Engineering Health—but not fully executable until the seam-level decision rules are resolved.
- 2026-08-26: Built `output/tp-operating-model-v37.html`/`.pdf` on `review#3` from v36. Updated active four-category terminology to release domains, corrected Section 06.3 ownership, and verified the 1064 × 47,835px one-page PDF (798 × 35,876.2pt) including visual checks of Sections 06–06.3.
## 2026-08-26 — Final-state review remediation plan

- Created `working-docs/PLAN-2026-08-26-final-state-review-remediation/`, modelled on the earlier simplification-execution folder: one control-plane overview, 18 target-specific plans, a cross-cutting contradiction/rights audit, and mandatory validation/closeout (21 files total).
- The plan turns the review's two blockers and six execution gaps into Decisions A–K, explicit dependencies, section-level action sequences, protected invariants, organisational actions, scenario tests, and done criteria. It is proposed only; no operating-model section or generated build was changed.
- Independent validation found and corrected three planning defects before closeout: PM ownership is framed as problem/outcome/scope rather than “product solution design”; the existing L3 usability threshold is not silently replaced; and build guidance respects versioned hand-maintained HTML while protecting frozen `main` builds. All 21 files have clean diagnostics and `git diff --check` passes.

## 2026-08-27 — Gerolds Product-Section-Arbeit selektiv in `review#3` integriert

- Gerolds committed Product-Arbeit aus `origin/Product` semantisch und ohne Checkout, Merge-State, Staging oder Commit in den Working Tree von `review#3` integriert. Geändert wurden ausschließlich Sections 03, 04, 04.1, 04.2, 04.3, 07 und 09; Product-Änderungen in 01, 02, 06.2, 15 und 99 blieben unverändert.
- Decisions A–G und I–K des Remediation-Control-Planes blieben maßgeblich. Decision A ist jetzt konsistent: formales L1/L2 nur für Big Rocks, team-lokal dieselben Discovery-Tiefen ohne L1/L2-Objekte oder Board-Gate. Decision B ist im RACI getrennt: PM A/EM C für Problem, Outcome und Scope; EM A/R/PM C für Technical Solution Design. Vor L3 liegt Feasibility plus ausreichender technischer Ansatz, nach L3 detailliertes Design und L4/L5-Dekomposition.
- Gerolds Product-Standards-Baseline ist integriert: `Assumptions tested`, Evidence-/Customer-Contact-Bar, proportionaler Usability-Ansatz, PM-Ramp, VP-Product-Accountability und Product-Standards-RACI-Zeile. Decision H bleibt im Control Plane formal offen: explizit zu bestätigen sind `no evidence` als vollständiger Eintrag, begrenztes VP-Product-Sampling/Leserecht sowie die Abgrenzung Customer Contact zu Big-Rock-Usability; reale Beispiele und 11/13-Signal bleiben Ausführungsschritte.
- Remediation-Plan neu validiert und mit datierten Ausführungsständen in 00-overview, 03, 04.1, 04.2, 04.3, 07 und 09 aktualisiert. A/B-Arbeit ist erledigt oder klar teilweise markiert; C–G und I–K bleiben in ihren vorgesehenen Canonical-Section-Pässen offen.
- Validierung: `git diff --check` sauber, keine staged Änderungen, ausgeschlossene Dateien byte-identisch zu HEAD, Markdown-Diagnostics sauber. Kein Commit erstellt.
## 2026-08-27 — Decision H plan correction and validation

- Erratum to the earlier Product-integration status: Decision H is formally confirmed by VP Product (Gerold), 27.08.2026, on CTO direction of 26.08.2026; it is not an open decision.
- Audited all 22 Markdown files in `working-docs/PLAN-2026-08-26-final-state-review-remediation/`. Eight H-dependent files were corrected; the other 14 required no H change. Diagnostics, stale-wording scan, code-fence balance, `git diff --check`, staging check, and excluded-file check all passed.
- Remaining items are execution only: two real worked example pairs from VP Product and full application of the confirmed H wording to canonical Sections 04.2/04.3 and Decision K signal 5 in Sections 11/13. The Product Standards RACI row is already implemented.

## 2026-08-27 — Remediation sequence step 1 (Decisions A/B) completed

- Completed the residual A/B alignment after Product integration: shallow Big-Rock Level 1 checklist and qualification language, explicit Board-funded Level 2 RACI activity, explicit PM product-versus-EM technical ownership in Delivery, and explicit non-transferable EM technical-design accountability in Engineering Standards. Sections 04.2 and 07 required no further A/B edits.
- Updated `sections/CHANGELOG.md` and relevant remediation-plan execution states. Semantic review found zero A/B issues; critical RACI rows each have exactly one A/A-R; format, staging and excluded-file checks passed. Next is portfolio/capacity execution under Decisions C/D.

## 2026-08-27 — Remediation sequence step 2 (Decisions C/D) completed

- Implemented the four-category integrated Jira portfolio, common states/fields, 100% per-team quarterly envelopes, Jira Actuals and variance/data-quality thresholds across Sections 03, 04.1, 06.1, 06.3, 07 and 09. Product Opportunities retain their lifecycle; non-product work is not forced through Discovery.
- Separated portfolio category from CapEx/OpEx and clarified Board expectation, Finance recognition, PM/EM mapping and HoPO reporting/no-approval rights. Material-item shares now reconcile to category envelopes; non-product field owners are explicit.
- Validation closed all semantic-review findings; all 13 Portfolio & Capacity RACI rows have one A/A-R; format, staging and protected-section checks passed. Real-quarter reconciliation and Board rehearsal remain organisational execution.
## 2026-08-27 — Remediation sequence step 3 (Decisions E/F/G + incident-scope J) completed

- Implemented single Release PM accountability, bounded no-date commitment escalation, Tech Radar/ADR decision rights, and Incident Commander/communication/DPO-notification/agent-pause-restart/corrective-action rights across Sections 04.2, 05, 05.2, 06.2–06.4, 07, 09 and 13. HoPO remains framework/visibility/escalation only; no standing meeting, Architecture Board or executive release approval was added.
- Four semantic-review passes closed all in-scope ambiguities. Exactly-one-A validation passes for 86 RACI rows except the documented joint-commitment exception. Normal agent runtime permissions/HITL/release controls remain deliberately deferred to the target-picture-first Decision J pass; organisational rehearsals remain open.
## 2026-08-28 — Remediation sequence step 4 (Decision H) completed

- Completed Decision H across the L3 contract, Product Standards, roles/RACI, rollout and North Star: honest evidence without a confidence gate; artefact-only exceptions; bounded VP Product calibration; 30-day ramp; and Decision K signal 5 as protocol completion. No score, ranking, comparison, Snapshot entry, new meeting or VP Product Spec approval was added.
- Semantic review approved. Nils deferred the two anonymised real example pairs to VP Product; marked invented placeholders stay excluded from calibration. Next block is Decision I.
## 2026-08-28 — Remediation sequence step 5 (Decision I) completed

- Decision I is canonical in Section 05.1 and aligned through Sections 02, 06.1, 06.3, 07 and 09. Data Platform and Cloud Platform each have one accountable owner, one integrated-Jira service record with exactly seven elements, and a separate 100% team envelope; execution may be delegated without moving accountability.
- Stage 2 of the existing QPW has five sessions: VP Product owns the three engine sessions, VP Data owns Data Platform and Head of Cloud owns Cloud Platform. Platform sessions require no PM; affected PMs/EMs participate only as needed. Facilitation may be delegated without moving accountability; cross-envelope/strategic trade-offs remain in the QPW.
- Existing operating cadence carries SLO and adoption/friction evidence. No new role, council, standing format, approval, mechanism, parallel truth or Berlin frontend-framework scope was introduced.
- Independent semantic review approved; all scenarios and structural checks passed; 92 RACI rows validate except the deliberate delivery-commitment exception. Real service-record content, SLO baselines and the first six-team envelope dry run remain organisational execution.
## 2026-08-28 — Remediation sequence step 6 completed in reduced generic scope

- Nils confirmed that the Target Picture is a non-canonical draft/future example. Decision J was reduced to three Operating Model rules in Section 05.2: named human accountability; automatic action inside approved boundaries with human authorisation for external, financial, destructive or personal-data actions; and reuse of existing Engineering, Release and Incident controls without a separate AI process.
- Section 09 now points the no-agent-`A` footnote to Section 05.2. No new role, RACI row, meeting, mechanism or operative edit to Sections 02, 06.2, 06.4, 07 or 10 was needed.
- Detailed runtime/permission/IAM, logging, versioning, observability, technical rollback and Nexus/Beacon/Flux/MCP rules are explicitly outside this remediation. Semantic review approved; 92-row RACI and structural/Git checks passed.
## 2026-08-28 — Remediation sequence step 7 summary alignment completed

- Section 02 gained one navigation-only sentence for Decisions C/D/G: integrated portfolio → 04.1/06.1; quarterly capacity envelopes → 06.3; Tech Radar/triggered ADRs → 05.2; role and decision-right alignment → 07/09.
- Decision I was already sufficiently summarized. Reduced-scope Decision J required no Section 02 edit; no Target Picture/runtime detail, model rule, role, meeting, mechanism or authority changed.
- Semantic review approved; all six references resolve; structural and Git checks passed.
## 2026-08-28 — Plans 98/99 aligned to reduced Decision J

- Nils correctly identified that final audit/closeout still encoded the superseded target-picture-first runtime programme. Plan 98 now tests the generic Section-05.2 rule, no AI/automation `A`, non-canonical Target Picture boundary and unchanged incident controls; Plan 99 applies the same boundary while retaining full RACI, six-envelope capacity, Product, metrics, build and closeout checks.
- `00-overview.md` preserves historical J text but adds explicit execution precedence and a replacement scenario 9 for steps 9–10. Detailed Nexus/Beacon/Flux/MCP runtime/permission/IAM/logging/versioning/observability/technical-rollback design remains outside scope.
- Semantic review approved; all 10/13 actions remain; structural and Git checks passed.
## 2026-08-28 — Remediation sequence step 8 (Decision K) completed

- Section 13 now holds exactly six complete Decision-K signals; Section 11 owns six baseline actions and a non-circular rollout boundary; Section 06.1 adds the on-time-verdict formula; Section 04.3 makes annual team coverage composition rather than a quarterly quota.
- Baselines are due 30.09.2026; rollout completion is required by then so Q4 is the full post-completion signal-6 window. A missed date is a failed prerequisite, not a deferred evaluation.
- No composite, seventh signal, ranking, quality score, padding, new meeting/process/role/RACI row was added. Two real Product examples remain separate H organisational input. Second semantic review approved; structural, RACI and Git checks passed. Build remains for plan 99.
## 2026-08-28 — Sections cleaned to current-state-only prose

- Removed internal Decision-letter, remediation/pass/sequence, dated closure, move/rename and former-structure narration from live `sections/*.md`; retained standalone rules, genuine open questions, legitimate operational decision terminology and external provenance. History is confined to CHANGELOG, working documents and Memory.
- Fifteen section/supporting files changed with no substantive authority, threshold, current commitment, RACI or six-signal change. Resolved README rows were removed and inbound references repointed to canonical current sections/risks.
- A first semantic review found two lost provenance anchors; Petra Wille's PM-deployment source and the Teamperature input path were restored. Second review approved. RACI 92/92, North Star 6/6, rollout baselines 6/6, Markdown, protected-path, staging and diff checks passed. No commit created.
## 2026-08-28 — Plan 98 semantic and decision-rights audit completed

- Completed the cross-cutting A–K audit under the reduced Decision-J precedence. Corrected the Discovery evidence gate, separate AI process/guideline, Target Picture status, QPW/L3 rights, Data/ML readiness versus PM Go/No-Go, notification rights, Four-Risks/touchpoint references, and stale deputy/layer summaries. A first rerun found and closed three downstream remnants: joint L3 approval language, unconditional usability validation, and orphaned AI-guideline obligations.
- Final independent review approved all ten scenarios. No new governance or RACI assignment was introduced; 92 RACI rows, six North-Star signals, six rollout baselines, Markdown, protected paths, staging and diff checks passed. Plan 99/build remains pending after Humanizer step 9.5.
## 2026-08-28 — Humanizer step 9.5 completed

- Reviewed all live Section prose after Plan 98. Only the Section 02 opening and Section 06.4 learning close needed safe style edits; structured content and semantics were protected. Final semantic review stayed APPROVED and all Plan-98 structural/scenario checks passed. No build or commit.
## 2026-08-28 — Makers Manifesto and external AI-guidance boundary restored compactly

- Post-Plan-98 clarification from Nils: retain the Makers Manifesto as a principles source and create detailed AI engineering guidance outside the Operating Model. The guidance sits under existing Engineering Standards and may not create a separate process, approval, role, RACI assignment or decision right. The three reduced-J rules remain canonical; the removed change-path table and duplicate control list stay out.
- Canonical revalidation APPROVED after the full no-new-governance boundary was added; all ten scenarios pass. Generated v37 remains deferred to Plan 99/build.
## 2026-08-28 — Capacity-envelope concept explained

- Clarified that a team envelope is the coarse quarterly allocation of one team's available capacity: the four exclusive portfolio categories total 100%, and item shares roll up within each category.
- Distinguished the 100% planning denominator from individual utilisation, fixed hours, additional capacity, or a delivery commitment. New demand must displace another share or trigger an explicit replan; cross-team work consumes a separate share in every affected team's envelope.
## 2026-08-28 — External terminology review of capacity envelopes

- Official SVPG/Cagan, Team Topologies, Atlassian and SAFe sources do not establish “team envelope” as a standard product-operating-model term. SVPG stresses focus, available time, team objectives and solution autonomy; Team Topologies stresses flow, stable boundaries and cognitive load; Atlassian uses capacity planning/allocation; SAFe Lean Budgets concerns financial value-stream funding.
- Recommended terminology if revised: `quarterly team capacity plan` for the artifact, `capacity allocation` for the mechanism, and `planned capacity share` for category/item percentages. Envelope is defensible only as an explicitly defined internal metaphor. The mechanism remains Cagan-compatible only if it sets focus and constraints without prescribing features or solutions.
## 2026-08-28 — Team capacity planning and L1/L2 boundary plan completed

- Created `working-docs/PLAN-2026-08-28-team-capacity-planning-and-l1-l2-boundary.md`, ready for implementation. It removes future `envelope` terminology, limits Board initiative involvement to L1 qualification plus bounded L2 discovery investment, and moves complete delivery-team planning to EM-accountable/PM-responsible team work while retaining VP Data/Head of Cloud platform accountability.
- Fixed terminology, target RACI, QPW baselining without senior approval, CTO-versus-Board escalation, conditional variance ownership, file sequence, non-goals, 14 scenarios and build validation. Final semantic review approved with zero findings; `git diff --check` passed. No `sections/*.md` or output file was changed by this planning task.
## 2026-08-28 — Team capacity planning plan step 1 completed

- Reworked Section 06.3 as the canonical Quarterly Team Capacity Planning source: six plans, plain-language 100% denominator, four-category example, Planned Category Share/Expected Capacity Share roll-up, explicit contingency and preserved Jira Actuals/>10pp/non-utilisation/non-commitment rules.
- QPW now forms team proposals; EMs baseline delivery-team plans with PM Product responsibility, while VP Data/Head of Cloud retain platform-plan accountability. Session ownership is not plan approval; L2 guardrails fund Discovery, and CTO/Board escalation is closed by decision domain.
- First semantic review found and removed an inherited `delegated operating lead` label; final review approved with zero findings. Zero `envelope` matches remain in 06.3 and `git diff --check` passed. Added traceability to CHANGELOG; Sections 07/09 and other cross-references remain planned follow-up steps.
## 2026-08-28 — Team capacity planning plan step 2 completed

- Sections 07 and 09 now match the team-owned Quarterly Team Capacity Planning mechanism: delivery-team EMs own complete-plan integrity, baselining and >10pp response; PMs own Product demand and Product Opportunity selection/prioritisation; VP Product and VP Engineering provide strategic/engineering context and resolve only escalated domain conflicts, without plan approval. VP Data and Head of Cloud retain platform-plan accountability.
- The duplicate Stage-2 forecast and strategic/cross-team envelope RACI rows were removed without losing Expected Capacity Share or item-hygiene responsibility. All 90 activity rows retain exactly one A/A-R except the documented joint Delivery commitment. A first semantic review caught duplicate VP Product/PM authority; the corrected wording passed final review with zero findings. Later plan steps still cover Sections 03/04/05.1/06.1/02/13 and the build.
## 2026-08-28 — Team capacity planning plan step 3 completed

- Sections 03, 04.1 and 04.2 now close the Direction/Discovery boundary: formal L1/L2 applies only to cross-team or rough pre-plan >25% Big Rocks; the Board orders Big Rocks and funds one Discovery WIP slot, results window and optional rough per-team band, never a complete plan or Delivery commitment. Existing strategy/non-goal, interruption and strategic CapEx/OpEx rights remain intact.
- Exactly two Discovery→Direction touchpoints remain. Team-local selection stays with PM/team; invalid L2 can stop with evidence and Board information; successful L2 still needs L3, team planning, L4 decomposition and real-capacity sizing. Active L2 guardrails enter plans before results; mature output only informs potential later Delivery.
- A first semantic review caught and corrected Commercial decision-right leakage and a missing active-L2 planning input. Final review approved with zero findings; RACI and diff checks pass. Section 06.1 and Sections 02/05.1/13 remain Steps 4–5; no build.
## 2026-08-28 — Team capacity planning plan step 4 completed

- Section 06.1 now matches the team-owned plan model: decision sources preserve Board/PM/EM/platform-owner boundaries; every affected team has its own Expected Capacity Share; material item shares reconcile to that team's Planned Category Share; contingency remains in Obligations & operations.
- Planned-versus-Actual uses classified Jira booked time. Delivery-team variance response is EM A/R and PM R only for Product impact; VPs resolve escalated domain conflicts, platform owners retain responses, and Head of Program Ops reports/escalates without deciding.
- Common states, six mechanisms, Decision Log, classification, Jira/Personio, >10pp/>5%/0% thresholds, CapEx/OpEx and individual-scoring prohibition were preserved. Final review approved with zero findings; Section 02/05.1/13 alignment and build remain later steps.
## 2026-08-28 — Planned platform-team scope correction and owner ratification

- Nils confirmed that Section 02 should become canonical for the complete six-team topology and shared Data/Cloud platform-as-product model; Section 05.1 should narrow to VP Engineering's four delivery teams, their boundaries and the OneCPA seam. This supersedes only Decision I's former canonical-home choice, not the platform accountabilities or seven-element guardrails.
- Plan: `working-docs/PLAN-2026-08-28-platform-team-scope-and-owner-ratification.md`. Existing platform content moves as a proposal pending accountable-owner ratification. VP Data and Head of Cloud review/edit their respective scopes in one implementation PR; both approvals and merge are the ratification record. No separate approval document or meeting. No operating-model section changed during planning.
## 2026-08-28 — Team capacity planning plan step 5 completed

- Sections 02, 05.1 and 13 now use the six complete Quarterly Team Capacity Plans, preserve platform-owner accountability, define Planned/Actual from Planned Category Share and classified Jira booked time, and exclude ordinary sequencing/within-plan Capacity Reallocation from Priority Changes.
- Consolidated semantic review corrected inherited broad Board routing in Sections 04 and 07, the L2 `Proposed`/`Committed` boundary in 04.1, and a Section-02 T-shirt-estimate conflation. Final Steps-1–5 review approved with zero findings.
- Validation: zero current-model `envelope`; six North Star signals unchanged; RACI 90/OK; `git diff --check` clean. No build or existing-output edit; later plan steps still own full source validation and versioned output generation.
## 2026-08-28 — Team capacity planning plan step 6 traceability completed

- Consolidated the newest CHANGELOG entry through Step 6 without creating a duplicate block. It now records terminology replacement, narrowed L1/L2 Board rights, L2 Discovery Investment Guardrails, team-created EM/PM plans, the platform-owner exception, and preserved mechanics/thresholds.
- Historical entries were not rewritten. No operating-model or output content changed in Step 6; Steps 7–8 remain validation and versioned build.
## 2026-08-28 — Team capacity planning plan step 7 source validation completed

- Source-consistency suite passed: no current former-term/alias matches, RACI 90/OK, exactly six North Star signals, Markdown structure clean, all checked Section/title/passage references resolve, and tracked/protected scope is clean.
- Independent semantic validation returned `APPROVED` with 9/9 authority assertions and 14/14 scenarios passing; no source correction was needed. `markdownlint` is not installed, so structural/reference/diff checks were used.
- Step 8 and build acceptance remain explicitly deferred; no HTML/PDF or existing output was touched.
## 2026-08-28 — Platform-team scope correction implemented through PR review gate

- Section 02 is now canonical for the complete six-team topology, shared Team Topologies model and seven-element Data/Cloud contract. VP-Engineering-owned Section 05.1 is retitled *Engineering Team Design & Boundaries* and narrowed to the four delivery teams, OneCPA seam and frontend-framework exception.
- Data and Cloud domain proposals are marked pending VP Data / Head of Cloud ratification. Open Item #23 excludes the settled CTO guardrail and existing accountabilities. The former Decision-I canonical-home choice is preserved but superseded in plan history and CHANGELOG.
- Final semantic review approved with zero findings; stale references were removed, one canonical contract table and two Pending markers remain, RACI ownership and `git diff --check` pass. Implementation is ready for the one-PR owner-review phase; no PR, commit, push, ratification or build yet.
## 2026-08-28 — Plan to retire standalone AdTech context

- Created `working-docs/PLAN-2026-08-28-adtech-context-redistribution.md`, ready for implementation. The plan retires Section 10 without renumbering 11–13 and preserves only incremental value in canonical owner sections.
- Target distribution: compact mrge release-risk rationale and notification-threshold contract in 06.2; platform-consolidation dependency-growth test in 05.1; one-role decision in 02, concentration risk in 12, corrected SAFe evidence once in 13. Duplicate release procedure, the unsupported week-of-output claim and DoorDash/Uber ratio analogy are not retained.
- Implementation must align 00/11/13, repository guidance, CHANGELOG, prior plan history and generated build atomically. No operating-model section or output was changed in this planning task.
## 2026-08-28 — Standalone Section 10 retired; AdTech context redistributed

- Implemented `working-docs/PLAN-2026-08-28-adtech-context-redistribution.md`. Deleted `sections/10-adtech-context.md` without reusing the number or renumbering 11–13.
- Section 06.2 now owns the compact silent-financial-exposure/blast-radius rationale and external-notification contract; Section 05.1 owns the consolidation dependency-growth test; Section 02 keeps the one-role ceiling, Section 12 the concentration risk, and Section 13 only a scale-context SAFe observation. Duplicate release procedure, the unsupported week-of-output claim and DoorDash/Uber ratio analogy were removed.
- Decision rights are unchanged: PM Go/No-Go; EM/Cloud/Data readiness; Head of Program Ops classification/timing/artefacts/escalation without approval or veto; responsible-management regulatory notification with mandatory DPO advice where personal data is affected.
- v37 was regenerated on `review#3`: 17 sections and 17 resolving TOC anchors, active Sections 01–07 and 09 only, one 798 × 15,685.5 pt PDF page at 20,914 px height. Full-page raster/readback, active-reference, unsupported-claim, HTML/tag/anchor, PDF-text and Git checks passed. Final independent semantic review: APPROVED.

## 2026-08-28 — Limited operating-model simplification plan agreed

- Nils confirmed a deliberately limited first simplification pass rather than a full redesign. The implementation plan is `working-docs/PLAN-2026-08-28-operating-model-simplification.md`; no operating-model section was changed while planning.
- Preserve L1–L5, six mechanisms, cadence, Product sampling, platform-contract content, six North-Star signals, and release/incident rights. Simplify through one canonical definition per rule, a 90→62-row RACI (including all three QPW session rows and 19 Incident & Security rows), and category-level capacity planning without mandatory item-level `Expected Capacity Share` or reconciliation.
- Keep six 100% team plans, four categories, 24 category Plan/Actual cells and the >10pp response trigger. Material items use six mandatory fields; `Committed` means selected/represented in a baselined plan but not started. Changes inside unchanged category shares stay team-local; category-share changes are Quarterly Replans.
- Also correct pending platform-proposal status and the no-staff-gate/readiness contradiction. Broader model cuts are explicitly deferred until this pass has been implemented and observed.

## 2026-08-31 — Limited operating-model simplification executed and v39 validated

- Executed `working-docs/PLAN-2026-08-28-operating-model-simplification.md` after revalidation on `simplification#3`: category-only planning, six material-item fields, plan-based `Committed`, explicit Capacity Reallocation/Quarterly Replan boundary, and canonical Section 03.2 L2 rules are now aligned across the model.
- Reduced the RACI from 91 to 62 rows (`12/5/6/5/3/9/19/3`) without losing release/readiness, incident, platform or QPW rights; only the joint post-Spec Delivery commitment has no single A. Pending Data/Cloud ratification and Open Item 23 remain open.
- First semantic review found four issues; all were fixed and the second review approved with zero findings. Built `output/tp-operating-model-v39.html` (20 sections) and one-page `v39.pdf`; structural, terminology, accountability, text-readback, visual and diff checks passed. No commit created. Full evidence is in the plan's Section 13 and the 31.08 CHANGELOG entry.

## 2026-08-31 — v39 Head of Program Ops role-card rendering correction

- Corrected the sole `Does NOT own` source label in `sections/07-roles.md` to the renderer's established `Does not own` convention. The exact-case mismatch had left the complete negative-ownership content in an unstyled residual bullet list. Rebuilt v39 HTML/PDF and verified `.ol.not`, the retained approval-right boundary wording, and the labelled PDF output. No model decision or mandate changed; no commit created.
## 2026-08-31 — Read-only current-state consistency audit

- Audited the active `sections/` corpus (historical `CHANGELOG.md` excluded): v39 build passed; no invalid active section-number references or broken local Markdown links. Roles, RACI, release decision/readiness, platform ownership and QPW ownership are internally aligned.
- Findings for follow-up: `sections/12-risks.md` over-broadens the Priority Change trigger and retains a stale monthly Direction Board window; several active citations still label parent `Section 03` as “The Direction Board” although that title now belongs to `Section 03.1`; root `README.md` retains the old Planning/section structure. No model content was changed by this audit.
## 2026-08-31 — Current-state audit findings corrected

- Narrowed Section 12 Risk 6 to the canonical Priority Change trigger, removed its obsolete monthly Direction Board window, and aligned all audited active Section-03 citations with 03.1/03.2/03.3 after the split.
- Updated root `README.md` to the authoritative current structure. Rebuilt v39 successfully; invalid active Section references, stale-target pattern searches and `git diff --check` all return clean. No commit created.
## 2026-08-31 — Five-change non-rollout coaching remediation plan drafted

- Wrote `working-docs/PLAN-2026-08-31-coaching-review-remediation.md` from an independent current-state review and external source checks. It excludes rollout, Section 11 and North Star signal 6.
- The five decision packages are: bound Head of Program Ops to Areas 1–2; retain but explicitly declare the EM-owned delivery backlog as an SVPG departure with PM-owned product ordering; run category-capacity Plan/Actual as a two-QPW-cycle observation rather than enforce the 10pp trigger; make design-capacity and product-bar learning observable without gates or scoring; and align DORA 2025, Product Council provenance, the three-framework count and CAPEX quorum representation.
- Important finding: the honest PO/backlog deviation analysis already existed in `sections/99-appendix.md`, but that file is excluded from generated output. The remedy is to surface the rule in Sections 02/07, not to claim SVPG support. No operating-model section was changed and no commit created.
## 2026-08-31 — Implemented the five non-rollout coaching remediations in v40

- Applied `working-docs/PLAN-2026-08-31-coaching-review-remediation.md` across the model, updated the plan status, and built `output/tp-operating-model-v40.html` / `.pdf`. Rollout stayed out of scope.
- Program Ops is now two-Area; the EM backlog split is visibly an mrge deviation; capacity variance is an observation for two QPW cycles; design/product calibration has non-gating triggers; and DORA/Council/framework/CAPEX wording is aligned.

## 2026-08-31 — Coaching-remediation implementation audit closed; v40 validated

- Completed the line-by-line validation and remaining implementation for `working-docs/PLAN-2026-08-31-coaching-review-remediation.md`. The product-design exception is evidence context, never a confidence or approval gate; quarterly calibration records only aggregate qualitative learning and the two-quarter durable-design decision trigger; VP Product owns that review.
- Capacity wording now consistently treats the first two QPW cycles as Plan/Actual observation with no variance-response obligation, while delivery-commitment calibration remains independent. The deliberate Section 11 rollout `>10pp` residue was not changed because rollout is out of scope.
- `node build/build.mjs` produced `output/tp-operating-model-v40.html` with 20 sections; `python3 build/pdf.py` produced the one-page v40 PDF. Generated HTML/PDF text contain the required wording and `git diff --check` passed. No commit created.
## 2026-08-31 — v40 cross-reference cleanup (A1–A5) closed

- `working-docs/PLAN-2026-08-31-v40-cleanup-and-external-benchmark.md` Part A verified v40's five-decision remediation via grep sweep + rebuild; found 5 leftover gaps (A1–A5). Nils fixed A2, A4, A5 directly (07-roles.md EM load table; 05.2 Planning-calibration rewrite; 04.2/04.3 design-exception + calibration-note dominant-gap line).
- Closed A1 (`06-operating-side.md` Open block still said "three Areas", contradicted "Two areas" earlier in the same file) and A3 (`11-rollout.md` Signal 2 row still described a mandatory >10pp response, contradicted Section 13's observation-period redefinition). Both were one-sentence fixes; rebuilt v40, 20 sections, clean.
- Part B of the cleanup plan (10 findings from `working-docs/COACHING-REVIEW-2026-08-31-external-benchmark.md`, an independent external-source review) is still open and unscheduled.
## 2026-08-31 — A1/A3 simplified; Part B re-scored for model weight

- Nils challenged whether the coaching changes actually make the model simpler. They did not: both first-pass fixes (A1, A3) restated rules owned elsewhere. Reworked to reference-only — A1 57→24 words, A3 50→30 and renamed to Section 13's *Capacity observation*. Lesson: a fix for a stale restatement must not be another restatement.
- New finding: Mechanism 5 claims "six signals", describes eight (incident + validation added later). Now item #0 of Part B, ahead of anything additive.
- Part B re-scored by model weight, not writing effort: #3b and #7 withdrawn, #3+#4 merged into one Lead Time read that ships only if the 06.3 quarterly question names a Snapshot signal to drop, #1 reduced from per-role to one block. Round now opens with the two removal items. Standing rule: no item ships without naming what it replaces.
## 2026-08-31 — Humanized section prose and rebuilt v40

- Reviewed every editable Markdown file directly under `sections/`. Only five had safe prose-only candidates: `04.1-product-discovery.md`, `06.4-incident-model.md`, `11-rollout.md`, `12-risks.md`, and `99-appendix.md`.
- Replaced rhetorical or abstract framing with direct operational language. Rules, ownership, citations, cross-references, Markdown structures, and renderer-sensitive content were preserved. All other section files were intentionally left unchanged.
- Rebuilt `output/tp-operating-model-v40.html` successfully (20 configured sections; 570 KB) and confirmed revised text in the generated HTML. `git diff --check` passed. No commit created.
## 2026-08-31 — Part B.1 implemented, zero net words

- Nils chose to implement only B.1 of `working-docs/PLAN-2026-08-31-v40-cleanup-and-external-benchmark.md` — the removal-first half. `sections/` went 46,466 → 46,466 words: four findings closed, four restatements removed, nothing longer.
- #0 dropped Mechanism 5's six-signal enumeration (the section described eight) rather than correcting the count — the syncable list was the defect. #5 named the repeated escalation shape **the assumption ladder** once in Section 09 and turned the 09 paragraphs and the 06.2 bullet into references; Section 05 stays the canonical operative site. #8 moved engaged design capacity into Big-Rock *Ideation & Solutioning* (sequence only). #10 made Section 13 state which SAFe machinery mrge deliberately declines.
- B.2 and B.3 remain unimplemented by decision. The standing rule that produced this shape: no item ships without naming what it replaces.

## 2026-10-01 — Local Docker host for the Data Plan planning doc

- Added `planning/host/` (Dockerfile, compose, dependency-free Node server, `claude-shim.js`, README). The doc saves through the artifact runtime's `claude.use("db")`, which does not exist locally, so the server emulates it and persists to `planning/host/data/db.json` (bind mount, git-ignored, atomic writes, flushed on SIGTERM). Compose binds `127.0.0.1:8080` and uses `restart: unless-stopped`.
- Verified without Docker (not installed on this machine): 24 API checks, plus the real page in a browser across a SIGTERM and restart — commits, team changes, settings, edits and new initiatives all survived. The Docker build and compose file are untested.

## 2026-10-01 — Capacity rail rebuilt and made interactive (Data Plan doc)

- `planning/q4-planning.html`: the capacity rail segments now sit on fixed percentage positions (animated top/height, left/width when narrow) instead of flex-grow plus clip-path reveals, which could render collapsed mid-animation. Added: hover/focus an uncommitted initiative shows a ghost block, "+N" readout and what would be left or exceeded; a tooltip on blocks; click or Enter on a block jumps to its card; the overflow area pulses.
- Checked in the browser at desktop and 760px: segments tile the bar exactly, no overlap, no console errors, saved settings untouched. Not checked at a true phone width.
