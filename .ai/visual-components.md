# Visual Components Library

Notes, markup skeletons and hard-won gotchas for the components used in the generated `tp-operating-model-vN.html`/`.pdf` builds. Check here **before** building a new component; extend what exists, and write down anything genuinely new.

**The CSS is not here.** It lives in `assets/mrge-doc.css`, which every build inlines. This file used to carry copies of it, and the copies drifted. Component styles are numbered by section in that file (§13 is the org chart, §12 the block divider and block flow, and so on). If this file and the stylesheet disagree about markup, trust the stylesheet.

**Most content needs no component.** The generator styles Markdown tables, quotes, lists and headings on its own, and turns a run of headings into cards or role cards when the markdown carries a `<!-- mrge:cards -->` or `<!-- mrge:roles -->` directive. See `.ai/visual-output.md` for the directive vocabulary. Reach for a hand-built component only where Markdown genuinely cannot express the shape: a nested org chart, a zoom-in flow, a convergence diagram.

**Hand-built components live in `build/partials/*.html`** and are pulled into a section with `<!-- mrge:include file="partials/x.html" -->`. A partial that restates facts also stated in the markdown declares them at the top:

```html
<!-- mrge:requires "Team Hamburg", "Team Berlin", "OneCPA" -->
```

The build then fails if any of those strings disappears from the section's markdown, so a chart cannot quietly outlive the text it illustrates. Use it for every fact a diagram asserts.

**The gotcha that applies to every component here:** use `display:table`/`table-cell` for any row of equal-ish boxes and `inline-block` for pills — never `display:flex` or `inline-flex`. WeasyPrint duplicates and misplaces content when a flex row mixes fixed-size and flexible children, and it lays `inline-flex` out as a block, which stretches every tag and badge to the full width of its container. Every component below is table-based for that reason, not because flexbox would be wrong in a browser.

---

## Org Chart

**Use for:** any hierarchical org/team structure — a top box, one or more labelled rows of boxes beneath it, optionally nested groups (e.g. an engine containing multiple teams), optionally a distinct "enabling/platform" tier styled differently from the main hierarchy. Originally built for Section 02's Org Structure (CTO → Leadership line → Delivery teams by engine → Platform teams), but the shape generalizes to any similar structure.

**Lives in:** `build/partials/org-structure.html`, included by Section 02. That file is the component; the skeleton below documents its shape.

### CSS

In `assets/mrge-doc.css`.

### Markup (generic skeleton)

```html
<div class="orgchart">
  <!-- Top box (e.g. CTO) -->
  <div class="oc-cto-wrap"><div class="oc-cto">TOP ROLE<span class="oc-tag">· tagline</span></div></div>
  <div class="oc-connector"></div>

  <!-- A row of equal-weight boxes (e.g. leadership line) -->
  <div class="oc-label">Row label — uppercase, small caps</div>
  <div class="oc-row">
    <div class="oc-cell"><div class="oc-box">Box 1</div></div>
    <div class="oc-cell"><div class="oc-box">Box 2</div></div>
    <!-- ...one .oc-cell per box -->
  </div>

  <!-- A row of grouped boxes (e.g. engines, each containing 1+ teams) -->
  <div class="oc-label violet">Second row label</div>
  <div class="oc-row oc-engines">
    <div class="oc-cell" style="width:38%">
      <div class="oc-engine">
        <div class="oc-engine-h">Group name <span class="oc-sub">subtitle</span></div>
        <div class="oc-teams"><div class="oc-team">Item A</div><div class="oc-team">Item B</div></div>
      </div>
    </div>
    <!-- set each .oc-cell's inline width so group widths reflect how many items each holds
         (e.g. a 2-team group wider than a 1-team group) — not automatic, size by hand -->
  </div>

  <!-- Distinct "enabling" tier, e.g. platform teams — dark cards with a pill tag -->
  <div class="oc-label">Platform tier label</div>
  <div class="oc-row">
    <div class="oc-cell">
      <div class="oc-ptbox">
        <div class="oc-pt-name">Team name</div>
        <div class="oc-pt-desc">One-line description of what it serves</div>
        <span class="oc-pt-tag">MODE TAG</span>
      </div>
    </div>
    <!-- one .oc-cell per platform-tier box -->
  </div>
  <p class="oc-note">Optional small italic caption below the whole chart.</p>
</div>
```

### Notes

- The centered top box (`.oc-cto`) uses `display:table` + `margin:0 auto` rather than flexbox centering — reliable in WeasyPrint, where flex-based centering of a shrink-to-fit block has been inconsistent.
- `.oc-cell` width is set inline per use case (`style="width:38%"` etc.) rather than via a CSS class, because group sizing is content-dependent (a 2-item group should read as wider than a 1-item group) — there's no automatic proportional sizing built in.
- `.oc-ptbox` (dark) is deliberately visually distinct from `.oc-engine`/`.oc-box` (light/warm) — use the dark variant specifically for teams whose role is to *enable* others (platform teams, X-as-a-Service providers), not for teams that ship product directly. This distinction is the point of the component, not a style preference.
- Don't duplicate information the chart already shows as separate prose lines directly above/below it (e.g. a redundant "Leadership line: A, B, C" sentence right next to the leadership row) — the chart replaces that, it doesn't just illustrate it. Keep prose for the deeper reasoning (why this structure, trade-offs, etc.), not for restating what's already visible.

---

### Fixed — engines row used to overflow the page on the right

Up to v37 the third engine card (`MaxBounty · Team Ottawa`) was clipped at the right page edge in
the PDF, in every build back to v33. The cause was `border-spacing`: it adds *(cells + 1) x gutter*
to the table's own width, and no negative-margin compensation gets that exactly right once the cells
also carry percentage widths — `calc(100% + gutter)` under-compensates and `calc(100% + 2 x gutter)`
over-compensates, which is why the obvious correction appeared to make it worse.

Fixed in v38 by dropping `border-spacing` entirely: gutters now come from `padding-right` on
`.oc-cell` (and `.oc-team-cell`), cleared on `:last-child`. Padding lives inside the cell, so the
table is exactly 100% wide and nothing can overflow. If you add a new row type to this component,
give it padding, not border-spacing.

## Block Flow — Section 02

**Lives in:** `build/partials/02-flow.html`, pulled in by the `<!-- mrge:diagram … partial="…" -->` directive above Section 02's ```mermaid block. The mermaid source stays in the markdown as the machine-readable record of the same graph; the build renders the partial instead.

**Why hand-built:** mermaid's auto-layout, dagre and elk alike, puts the three stages in the wrong reading order for this graph (elk renders Delivery above Direction) and can only draw the Operating layer as a fourth node in a sequence, which is exactly what it is not. Reading order carries meaning here, so the layout is authored rather than computed.

---

## Discovery Telescoping Flow

**Use for:** any three-tier "zoom in" structure — a portfolio-level flow, one stage of which is itself a multi-step flow shown zoomed-in directly below it, plus small numbered external-governance touchpoint markers and small italic sub-tags per box (e.g. a tool's real status-field value). Built for Section 03b's Idea Board → Portfolio Kanban → Team Discovery Flow (the latter is a zoom into Portfolio Kanban's "in Discovery" stage), replacing three separately-numbered step lists that read as unrelated when stacked in prose. Reuses the Org Chart component's `.oc-row`/`.oc-cell`/`.oc-box`/`.oc-label` vocabulary — extend that component's classes rather than duplicating them if both appear in the same build.

**Lives in:** `build/partials/04.1-discovery-flow.html`, included by Section 04.1. Built into the generated build for the first time in v38 — the spec sat unbuilt from Jul 2026, while Section 04.1's own prose referred to the diagram twice (*"are shown in the diagram"*, *"the Discovery Telescoping Flow diagram's stages"*). Check that kind of forward reference when a component spec goes unused: the text may already be promising a picture the build does not draw.

### CSS

These extend the org-chart classes; all of them are in `assets/mrge-doc.css` §13.

### Markup

```html
<div class="orgchart">
  <div class="oc-touchpoint"><span class="oc-tp-n">1</span>Direction Board — strategy filter (03a)</div>
  <div class="oc-label">Idea Board</div>
  <div class="oc-row">
    <div class="oc-cell"><div class="oc-box">Ideas<span class="oc-tag-small">Jira: Parking Lot</span></div></div>
    <div class="oc-cell"><div class="oc-box">In Assessment<span class="oc-tag-small">Jira: Backlog</span></div></div>
    <div class="oc-cell"><div class="oc-box accent">Qualified<span class="oc-tag-small">= an Opportunity</span></div></div>
    <div class="oc-cell"><div class="oc-box muted">Trash<span class="oc-tag-small">terminal, not a failure</span></div></div>
  </div>

  <div class="oc-touchpoint"><span class="oc-tp-n">2</span>Direction Board — Big Rock sign-off, conditional (03a)</div>
  <div class="oc-label">Portfolio Kanban — VP Product view</div>
  <div class="oc-row">
    <div class="oc-cell"><div class="oc-box">Qualified</div></div>
    <div class="oc-cell"><div class="oc-box accent">in Discovery<span class="oc-tag-small">Product/Tech Discovery</span></div></div>
    <div class="oc-cell"><div class="oc-box">in Delivery<span class="oc-tag-small">Planning, Approved</span></div></div>
    <div class="oc-cell"><div class="oc-box">in Validation<span class="oc-tag-small">Done</span></div></div>
    <div class="oc-cell"><div class="oc-box">in Sunsetting<span class="oc-tag-small">to be added to Jira</span></div></div>
  </div>

  <div class="oc-zoomwrap">
    <div class="oc-zoomwrap-label">Zoom into "in Discovery" — Team Discovery Flow</div>
    <div class="oc-row">
      <div class="oc-cell"><div class="oc-box">Context &amp; Problem</div></div>
      <div class="oc-cell"><div class="oc-box">Problem Validation<span class="oc-tag-small">PM-led</span></div></div>
      <div class="oc-cell"><div class="oc-box">Ideation</div></div>
      <div class="oc-cell"><div class="oc-box">Solution Validation<span class="oc-tag-small">EM-led</span></div></div>
      <div class="oc-cell"><div class="oc-box accent">Synthesis<span class="oc-tag-small">→ L3 Spec input</span></div></div>
    </div>
  </div>

  <div class="oc-legend">
    <p><strong>①</strong> Strategy filter atop the Idea Board — ideas that don't connect to current strategy move to Trash.</p>
    <p><strong>②</strong> Big Rock sign-off — only when an Opportunity crosses team boundaries or exceeds 25% of the team's capacity (Threshold Rule); most Opportunities skip this and just proceed.</p>
    <p>Exactly two Direction Board touchpoints in Discovery, nowhere else. WIP: one Opportunity in active Discovery per team.</p>
  </div>
</div>
```

### Notes

- `.oc-tag-small` is the box-level equivalent of a table footnote — used here to carry each stage's real Jira status-field value, so the diagram is also the status-mapping reference and a separate mapping table isn't needed alongside it.
- `.oc-touchpoint` renders as a small anthracite pill above the row it applies to, not attached to a specific box — keep the caption text itself short (under ~8 words) since it's rendered at 11px; put the fuller explanation in `.oc-legend` below the whole diagram, not in the pill.
- `.oc-zoomwrap` is the WeasyPrint-safe substitute for a literal bracket/zoom-line connecting one row to a nested row below it — true SVG-style bracket paths inside an HTML/CSS table layout are fragile to get right in WeasyPrint, so a bordered, tinted wrapper box with a label plays the same visual role (this is nested inside that) without the risk.
- If a future section needs a *two*-tier version (no zoom-in row) or a *four*-tier version, this component still applies — just drop or add an `.oc-zoomwrap` block; the touchpoint/tag/legend vocabulary is independent of tier count.

---

## Source Attribution Badges

**Use for:** a short list of named sources (people, frameworks, internal documents) that jointly inform one model or section, converging into a single "this is the result" box — replacing a dense citation paragraph with a scannable row of badges. Built for Section 03b's Source Attribution + Tooling paragraph.

**Lives in:** `build/partials/04.1-source-attribution.html`, included by Section 04.1. Built in v38.

### CSS

Reuses `.oc-row`, `.oc-cell`, `.oc-box`, `.oc-label`, `.oc-tag-small`, and the `.accent` box variant from the Discovery Telescoping Flow component above — no new classes needed.

### Markup

```html
<div class="orgchart">
  <div class="oc-label">Four Sources — Attribution</div>
  <div class="oc-row">
    <div class="oc-cell"><div class="oc-box">Cagan / SVPG<span class="oc-tag-small">Direction Board lineage, Four Risks</span></div></div>
    <div class="oc-cell"><div class="oc-box">Petra Wille<span class="oc-tag-small">Idea Board, Assessment Checklist</span></div></div>
    <div class="oc-cell"><div class="oc-box">Teresa Torres<span class="oc-tag-small">Opportunity entity, WIP limit</span></div></div>
    <div class="oc-cell"><div class="oc-box">Gerold — Internal Docs<span class="oc-tag-small">L3 Contract, PM/EM split</span></div></div>
  </div>
  <div class="oc-row">
    <div class="oc-cell" style="width:100%"><div class="oc-box accent">mrge's Discovery Model</div></div>
  </div>

  <div class="oc-label">One Tool</div>
  <div class="oc-row">
    <div class="oc-cell"><div class="oc-box accent">Jira Product Discovery<span class="oc-tag-small">hosts all 3 boards, 2 views</span></div></div>
    <div class="oc-cell"><div class="oc-box">Direction Board's pre-read<span class="oc-tag-small">no separate reporting exercise needed</span></div></div>
  </div>

  <div class="oc-legend">
    <p><strong>Already matches, unprompted:</strong> Criticality field = Big Rock/Pebbles; Size field = T-shirt scale.</p>
    <p><strong>Still to add to Jira:</strong> "in Validation" and "in Sunsetting" statuses (Portfolio Kanban's last two stages).</p>
  </div>
</div>
```

### Notes

- The single full-width cell under the four source badges (`style="width:100%"`) is a convergence box, not a fifth peer badge — keep it visually distinct (accent fill) so it reads as "these four feed this," not "five equal items."
- Pair with one short sentence of prose per source only if the badge's `.oc-tag-small` genuinely can't fit the nuance (e.g. a reconciliation note like the Tech-Discovery-at-L3-not-L4 decision) — don't restate what the badge already shows.
- The `.oc-legend` block carries the two facts that don't fit a badge (a to-do and an unprompted match) — without it, both would otherwise need a leftover paragraph next to the diagram, defeating the point of replacing the prose.

---

_(more components to follow as new ones are built — add the CSS to `assets/mrge-doc.css`, the markup to `build/partials/`, and the notes here)_


## Block Divider + Block Flow

Added for the **v34 four-block restructure** (Aug 2026). Two related components: a full-width dark
**block divider** that opens each of the four owner-based blocks (03 Direction · 04 Planning ·
05 Delivery · 06 Operating), and a **block flow** that shows the hand-off artefacts between them
(used once, in Section 02).

The divider is deliberately the only dark surface in the body besides the cover — it is what makes
the four blocks readable as structure rather than as four more sections. Its sub-section table uses
`display:table`, **not flex**, for the same weasyprint reason documented for `.check-row`.

### CSS

In `assets/mrge-doc.css`.

### Markup — block divider

```html
<div class="blockdiv">
    <span class="bd-num">Block 03</span>
    <h2>Direction Side</h2>
    <p class="bd-owner">Owner · <strong>Direction Board</strong></p>
    <p class="bd-lead">Produces three artefacts and nothing else leaves this block: the annual strategy with its non-goals stated, the quarterly ordered priority list capped at 2–3 active cross-team programmes, and bounded one-off sign-offs. Each is logged as a Direction Commitment, which is what makes the direction stand until formally revisited. <strong>The boundary is a prohibition, not a preference:</strong> no solution design, no feature specs, no date commitments — three explicit ✗ rows in the ownership map. It decides which work and in what order; how and by when belong to the blocks after it. Hands the ordered priority list to the Discovery Side.</p>
    <div class="bd-subs"><div class="bd-sub"><span class="bd-k">03.1</span><span>The Direction Board — composition and its cap, cadence, the two standing outputs, bounded sign-offs, how quarterly priorities get set, the Critical Boundary, and the three interfaces to delivery</span></div></div>
  </div>
</section>
```

### Markup — block flow (Section 02 only)

```html
<div class="bflow"><div class="bflow-row">
    <div class="bflow-col"><span class="bflow-n">03 · Direction</span><p class="bflow-t">Direction Board</p>
      <div class="bflow-a">Annual strategy + non-goals</div><div class="bflow-a">Quarterly ordered priority list</div>
      <span class="bflow-hand">hands on · priority</span></div>
    <div class="bflow-col"><span class="bflow-n">04 · Discovery</span><p class="bflow-t">VP Product / PM</p>
      <div class="bflow-a">Validated Opportunity</div><div class="bflow-a">Approved L3 Spec</div>
      <div class="bflow-a is-decision">Release decision — PM decides, at every level</div>
      <span class="bflow-hand">hands on · the contract</span></div>
    <div class="bflow-col"><span class="bflow-n">05 · Delivery</span><p class="bflow-t">VP Engineering / EM</p>
      <div class="bflow-a">Delivery commitment — PM + EM + team</div><div class="bflow-a">Deployed change, flag-dark</div><div class="bflow-a">Technical readiness sign-off</div>
      <span class="bflow-hand is-return">returns · readiness → PM</span></div>
  </div></div>
  <div class="bflow-layer"><span class="bflow-n">06 · Operating — Head of Program Ops</span>
    <p class="bflow-lt">A layer beneath all three, not a fourth stage. It carries visibility and an escalation duty across the flow and decides none of it.</p>
    <div class="bflow-ai">Decision Log</div><div class="bflow-ai">Release Calendar</div><div class="bflow-ai">Release-level classification</div><div class="bflow-ai">Release Readiness Checklist</div><div class="bflow-ai">Delivery Health Snapshot + exceptions</div></div>
  <div class="bflow-loop"><strong>Two feedback loops:</strong> delivery health from the Operating layer informs the next quarter's ordering in block 03, which is what stops the quarterly priority list from being re-decided on optimism — and outcome verdicts from block 04 feed the Board's Look Back, which is what keeps it honest about whether the last round of bets worked.</div>
```

### Notes

- **`.blockdiv` sits inside a `<section class="sec" id="sNN" style="padding-top:0">`** — the section's
  normal 76px top padding is suppressed because the divider carries its own 96px top margin. Without
  the override the gap doubles.
- **`.bd-num` is uppercase and letter-spaced**, so PDF text extraction returns `B L O C K  0 3`.
  Verify its presence with a whitespace-stripped comparison, never a plain substring match — same
  false-mismatch class as `h4.label` and `.box-title`.
- **Never render `.bflow` as four equal columns.** The v34 build did, with an `is-ops` fourth column
  carrying the node "Release decision — PM decides, co-signers sign". That put the release decision
  visually inside the Operating Side while the paragraph directly beneath said the opposite, and it
  drew the Operating Side as the fourth step of a sequence when it is a layer across the other three.
  The picture is what most readers take away, so it reinstated the gate that was removed in July 2026.
  Corrected Aug 2026: **three stage columns (`.bflow-col`) + one full-width band (`.bflow-layer`)**,
  with the release decision as an `.is-decision` artefact inside the Discovery column and readiness
  marked as a return (`.bflow-hand.is-return`) rather than a forward hand-off. `.bflow-col.is-ops`
  was removed with it — if it reappears, the diagram has regressed.
- **`.bd-subs` is a table, not flex.** A flex row mixing the fixed-width `03.1` key with a wrapping
  description duplicates or misplaces the key in weasyprint.
- **`.bflow` uses `display:table` with `table-layout:fixed`** so the four columns stay equal
  regardless of content length; the fourth column gets `.is-ops` (muted rather than warm) because the
  Operating Side hands visibility *back* rather than forward.
- The flow is **not** the L1–L5 ladder and must not be drawn as one — that hierarchy lives in
  Section 04.2 and showing both as chains invites conflating them.
- Mermaid is used for this diagram in `sections/02-model.md` (source of truth), but the HTML build
  renders it as CSS: **weasyprint does not execute JavaScript**, so a mermaid code block would come
  out as literal text in the PDF.
