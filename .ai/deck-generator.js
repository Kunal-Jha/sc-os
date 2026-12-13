/*
 * Leadership deck generator — produces output/tp-operating-model-vNN-leadership.pptx
 *
 * RUN ONLY WHEN EXPLICITLY ASKED. Unlike the HTML and PDF builds, the deck is
 * not regenerated as a side effect of editing sections/*.md — a full pass costs
 * build + validation + render + a visual check of every slide, usually with two
 * or three correction rounds. If a section edit makes the deck stale, say so and
 * leave it.
 *
 * Source of truth is sections/*.md. This script is the deck's equivalent of
 * .ai/visual-components.md for the HTML build: the reusable asset, so a later
 * revision edits slides rather than rebuilding 25 of them from scratch.
 *
 * Run:
 *   cp .ai/deck-generator.js <workdir>/build.js
 *   cd <workdir> && cp "inputs/mrge Design System/assets/logo/mrge-logo-{dark,white}.png" .
 *   NODE_PATH=$(npm root -g) node build.js /absolute/path/to/output/tp-operating-model-vN-leadership.pptx
 *
 * Requires pptxgenjs. The two mrge logo PNGs must sit next to the script —
 * they are embedded as base64, so the output has no external dependencies.
 *
 * Conventions that are easy to break (see the pptx skill for the full list):
 *   - pres.layout is set before any slide is added; coordinates past the edge
 *     are written, not clamped, so a wrong layout silently drops shapes.
 *   - Hex colours carry no leading '#' and no alpha — both corrupt the file.
 *   - Option objects are mutated in place by pptxgenjs; never share one
 *     shadow/options object across two add* calls.
 *   - Page numbers come from the PAGE counter in newSlide(), not from literals,
 *     so inserting a slide does not require renumbering the rest.
 *
 * After every build: python .agents/skills/pptx/scripts/office/validate.py <file>, then render to
 * images and look at them — text overflow is the defect this deck produces most.
 */

const pptxgen = require("pptxgenjs");
const fs = require("fs");

// ---- mrge brand tokens ----
const INK = "303640", LIME = "E3F966", WARM = "F2F3EA", WHITE = "FFFFFF";
const MUTED = "83868C", BORDER = "C0C2C5", HAIR = "E4E5E6", LILAC = "7F7CFF";
const INK_SOFT = "5A616B", CARD_DK = "3A4049", LINE_DK = "4A515C", DIM = "C7CBD2";
const CORAL = "FF6F6F", GREEN = "52CB90";
const FONT = "Outfit";

const logoWhite = "image/png;base64," + fs.readFileSync("mrge-logo-white.png").toString("base64");
const logoDark  = "image/png;base64," + fs.readFileSync("mrge-logo-dark.png").toString("base64");

const p = new pptxgen();
p.defineLayout({ name: "W", width: 13.333, height: 7.5 });
p.layout = "W";
p.theme = { headFontFace: FONT, bodyFontFace: FONT };

const W = 13.333, H = 7.5, MX = 0.62, CW = W - MX * 2;

// ---------- helpers ----------
let PAGE = 0;
function newSlide(color) { PAGE++; const s = p.addSlide(); s.background = { color: color ?? WHITE }; return s; }

function header(s, eyebrow, title, o = {}) {
  s.addText(eyebrow.toUpperCase(), { x: MX, y: 0.4, w: CW, h: 0.3, fontFace: FONT, fontSize: 11.5,
    bold: true, color: o.dark ? LIME : MUTED, charSpacing: 3, margin: 0 });
  s.addText(title, { x: MX, y: 0.7, w: o.tw || CW, h: o.th || 0.62, fontFace: FONT, fontSize: o.ts || 25,
    bold: true, color: o.dark ? WHITE : INK, margin: 0, valign: "top" });
}

function foot(s) {
  s.addText(String(PAGE).padStart(2, "0"), { x: W - 1.0, y: H - 0.5, w: 0.7, h: 0.3, fontFace: FONT,
    fontSize: 10, color: MUTED, align: "right", margin: 0 });
  s.addImage({ data: logoDark, x: MX, y: H - 0.52, w: 0.9, h: 0.28 });
}

function card(s, o) {
  s.addShape(p.ShapeType.roundRect, { x: o.x, y: o.y, w: o.w, h: o.h, rectRadius: o.r ?? 0.09,
    fill: { color: o.fill ?? WHITE },
    line: o.noLine ? { type: "none" } : { color: o.line ?? HAIR, width: 1 },
    shadow: o.shadow ? { type: "outer", color: INK, opacity: 0.10, blur: 8, offset: 2, angle: 90 } : undefined });
}

function disc(s, x, y, label, d, fill, ink) {
  s.addShape(p.ShapeType.ellipse, { x, y, w: d, h: d, fill: { color: fill ?? LIME }, line: { type: "none" } });
  s.addText(label, { x, y, w: d, h: d, fontFace: FONT, fontSize: d > 0.6 ? 17 : 14, bold: true,
    color: ink ?? INK, align: "center", valign: "middle", margin: 0 });
}

function bullets(s, items, o) {
  s.addText(items.map(t => ({ text: t, options: { bullet: { indent: 14 }, breakLine: true,
    paraSpaceAfter: o.gap ?? 6, fontSize: o.fs ?? 12, color: o.color ?? INK_SOFT, fontFace: FONT } })),
    { x: o.x, y: o.y, w: o.w, h: o.h, valign: "top", margin: 0 });
}

// pill / chip
function chip(s, x, y, w, h, text, fill, color, fs) {
  s.addShape(p.ShapeType.roundRect, { x, y, w, h, rectRadius: h / 2, fill: { color: fill }, line: { type: "none" } });
  s.addText(text, { x, y, w, h, fontFace: FONT, fontSize: fs ?? 10, bold: true, color, align: "center", valign: "middle", margin: 0 });
}

// ============================================================
// 1 — COVER
// ============================================================
{
  const s = newSlide(INK);
  s.addImage({ data: logoWhite, x: MX, y: 0.55, w: 1.5, h: 0.46 });
  s.addText("TECH & PRODUCT · OPERATING MODEL", { x: MX, y: 2.3, w: CW, h: 0.4, fontFace: FONT,
    fontSize: 14, bold: true, color: LIME, charSpacing: 4, margin: 0 });
  s.addText("Direction and delivery,\nstructurally connected.", { x: MX, y: 2.75, w: 11.5, h: 1.9,
    fontFace: FONT, fontSize: 42, bold: true, color: WHITE, margin: 0, valign: "top", lineSpacingMultiple: 1.05 });
  s.addText("Four connected sides working as one system — direction, planning, delivery, and operating-model ownership.", {
    x: MX, y: 4.75, w: 9.8, h: 0.6, fontFace: FONT, fontSize: 16, color: DIM, margin: 0, valign: "top" });
  s.addShape(p.ShapeType.line, { x: MX, y: 6.35, w: CW, h: 0, line: { color: LINE_DK, width: 1 } });
  s.addText([
    { text: "Leadership Team briefing", options: { bold: true, color: WHITE, fontSize: 13, fontFace: FONT } },
    { text: "     August 2026     ·     ~160 employees · ~50 in Tech & Product     ·     4 delivery teams · 3 engines", options: { color: "9AA0AA", fontSize: 13, fontFace: FONT } },
  ], { x: MX, y: 6.5, w: CW, h: 0.4, margin: 0, valign: "middle" });
  s.addNotes("Cover. Purpose today: align on the model as it now stands, and close on the commitments that make it work. The biggest change since the last version: no role in this model holds a gate.");
}

// ============================================================
// 2 — THE HEADLINE CHANGE (de-gating)
// ============================================================
{
  const s = newSlide(INK);
  header(s, "What changed most", "No role in this model holds a gate", { dark: true, ts: 30, th: 0.7 });
  s.addText("Until July 2026 the Head of Program Ops approved every L3 Spec and decided every cross-team release. Both gates are gone. What replaces them is not less rigour — it is rigour placed where the accountability already sits.", {
    x: MX, y: 1.5, w: 11.4, h: 0.75, fontFace: FONT, fontSize: 14, color: DIM, margin: 0, valign: "top" });

  const cols = [
    { h: "Non-compliance is visible, not impossible", d: "The Delivery Health Snapshot counts exceptions — work started on an unapproved Spec, releases shipped without a recorded checklist. Counted by initiative, never by person." },
    { h: "An escalation duty, not a veto", d: "The Head of Program Ops cannot block a decision — and is obliged to escalate one. Staying quiet about a pattern is the failure, not failing to stop a release." },
    { h: "Enforcement sits in the line", d: "Spec quality across the PM team is VP Product's. Feasibility and technical quality across the EM team is VP Engineering's. Existing accountabilities, now carrying the weight." },
  ];
  const cw = (CW - 0.45 * 2) / 3, y = 2.42, ch = 2.72;
  cols.forEach((c, i) => {
    const x = MX + i * (cw + 0.45);
    card(s, { x, y, w: cw, h: ch, fill: CARD_DK, line: LINE_DK });
    disc(s, x + 0.3, y + 0.26, String(i + 1), 0.48);
    s.addText(c.h, { x: x + 0.3, y: y + 0.85, w: cw - 0.6, h: 0.62, fontFace: FONT, fontSize: 13.5, bold: true, color: WHITE, margin: 0, valign: "top" });
    s.addText(c.d, { x: x + 0.3, y: y + 1.47, w: cw - 0.6, h: ch - 1.6, fontFace: FONT, fontSize: 11, color: DIM, margin: 0, valign: "top" });
  });

  card(s, { x: MX, y: 5.35, w: CW, h: 1.35, fill: LIME, noLine: true });
  s.addText("WHAT THIS TRADES AWAY — STATED PLAINLY", { x: MX + 0.35, y: 5.5, w: CW - 0.7, h: 0.3,
    fontFace: FONT, fontSize: 10.5, bold: true, color: INK, charSpacing: 1.5, margin: 0 });
  s.addText("A gate guaranteed a Spec had been looked at. Visibility only guarantees its absence gets noticed. That is a real reduction in certainty, accepted deliberately in exchange for teams that own their own bar. Watch item: if the exception count doesn't trend down over the first two quarters, we fix the line — we do not reinstate the gate.", {
    x: MX + 0.35, y: 5.85, w: CW - 0.7, h: 0.75, fontFace: FONT, fontSize: 12, color: INK, margin: 0, valign: "top" });
  s.addNotes("This is the single most important change to communicate. A mechanism earns its place by making a failure mode visible and expensive to ignore — not impossible.");
}

// ============================================================
// 3 — WHY WE'RE CHANGING (four structural failures, rewritten)
// ============================================================
{
  const s = newSlide(WARM);
  header(s, "Why we're changing how we work", "Four structural failures", { ts: 26 });
  s.addText("Not process complaints — architectural gaps in how work is organised. Each of the four sides is a direct response.", {
    x: MX, y: 1.35, w: CW, h: 0.35, fontFace: FONT, fontSize: 13, italic: true, color: MUTED, margin: 0 });
  const fails = [
    { n: "1", t: "Strategy and execution drifted apart", sev: "Critical",
      d: "Large revenue and innovation initiatives repeatedly lost alignment with time, resources and priorities — delay, rework, and misunderstanding between intent and what teams could commit to.",
      fix: "→ A distinct direction layer and planning layer" },
    { n: "2", t: "Deployment and release treated as one", sev: "Critical",
      d: "Treated as interchangeable in practice. That blurred ownership, weakened communication, and left business exposure decisions unclear.",
      fix: "→ Delivery separated from release; release control explicit" },
    { n: "3", t: "Infrastructure competed with product work", sev: "Significant",
      d: "Infrastructure changes were deferred or absorbed into product work without a clear balance of trade-offs — avoidable risk, harder balanced decisions.",
      fix: "→ Platform ownership, explicit prioritisation, shared governance" },
    { n: "4", t: "Domain expertise too concentrated", sev: "Significant",
      d: "PM capacity consumed by delivery mechanics belonging to EMs, while domain expertise stayed with commercial leaders rather than in the product organisation.",
      fix: "→ Sharper role boundaries; domain expertise into governance" },
  ];
  const cw = (CW - 0.45) / 2, ch = 2.32, y0 = 1.82;
  fails.forEach((f, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = MX + col * (cw + 0.45), y = y0 + row * (ch + 0.3);
    card(s, { x, y, w: cw, h: ch, shadow: true });
    disc(s, x + 0.3, y + 0.28, f.n, 0.52);
    s.addText(f.t, { x: x + 0.98, y: y + 0.24, w: cw - 2.3, h: 0.62, fontFace: FONT, fontSize: 14.5, bold: true, color: INK, margin: 0, valign: "middle" });
    chip(s, x + cw - 1.24, y + 0.32, 0.96, 0.36, f.sev, f.sev === "Critical" ? CORAL : LILAC, WHITE, 9.5);
    s.addText(f.d, { x: x + 0.32, y: y + 0.95, w: cw - 0.64, h: 0.95, fontFace: FONT, fontSize: 11.5, color: INK_SOFT, margin: 0, valign: "top" });
    s.addText(f.fix, { x: x + 0.32, y: y + ch - 0.55, w: cw - 0.64, h: 0.4, fontFace: FONT, fontSize: 11, bold: true, color: INK, margin: 0, valign: "middle" });
  });
  foot(s);
  s.addNotes("Section 01, rewritten Aug 2026. These four are the reason the model has the shape it has.");
}

// ============================================================
// 4 — THE MODEL: THREE STAGES AND A LAYER
// ============================================================
{
  const s = newSlide(INK);
  header(s, "The complete operating model", "Three stages and a layer", { dark: true, ts: 28, th: 0.65 });
  s.addText("Direction, Discovery and Delivery are stages: each moves work forward and hands a named artefact to the next. Operating is a layer: it moves nothing forward and makes the other three legible to each other and to the CTO.", {
    x: MX, y: 1.42, w: 11.6, h: 0.7, fontFace: FONT, fontSize: 13, color: DIM, margin: 0, valign: "top" });

  const stages = [
    { n: "03", t: "Direction", who: "Direction Board", out: "Annual strategy + non-goals\nQuarterly ordered priorities" },
    { n: "04", t: "Discovery", who: "VP Product / PM", out: "Validated Opportunity\nApproved L3 Spec · release decision" },
    { n: "05", t: "Delivery", who: "VP Engineering / EM", out: "Delivery commitment — PM + EM + team\nDeployed change, flag-dark\nTechnical readiness sign-off" },
  ];
  const cw = (CW - 0.9) / 3, y = 2.28, ch = 2.5;
  stages.forEach((st, i) => {
    const x = MX + i * (cw + 0.45);
    card(s, { x, y, w: cw, h: ch, fill: CARD_DK, line: LINE_DK });
    s.addText(st.n, { x: x + 0.3, y: y + 0.22, w: 0.8, h: 0.45, fontFace: FONT, fontSize: 20, bold: true, color: LIME, margin: 0 });
    s.addText(st.t, { x: x + 1.05, y: y + 0.22, w: cw - 1.3, h: 0.45, fontFace: FONT, fontSize: 19, bold: true, color: WHITE, margin: 0, valign: "middle" });
    s.addText(st.who.toUpperCase(), { x: x + 0.3, y: y + 0.75, w: cw - 0.6, h: 0.3, fontFace: FONT, fontSize: 9.5, bold: true, color: LIME, charSpacing: 1.5, margin: 0 });
    s.addText("HANDS ON", { x: x + 0.3, y: y + 1.2, w: cw - 0.6, h: 0.25, fontFace: FONT, fontSize: 8.5, bold: true, color: MUTED, charSpacing: 1.2, margin: 0 });
    s.addText(st.out, { x: x + 0.3, y: y + 1.45, w: cw - 0.6, h: ch - 1.6, fontFace: FONT, fontSize: 12, color: DIM, margin: 0, valign: "top" });
    if (i < 2) s.addText("→", { x: x + cw + 0.04, y: y + ch / 2 - 0.3, w: 0.4, h: 0.6, fontFace: FONT, fontSize: 22, bold: true, color: LIME, align: "center", valign: "middle", margin: 0 });
  });
  // return arrow note
  s.addText("Readiness returns to the PM, who makes the release decision  ·  delivery health and outcome verdicts both flow back into the next quarter", {
    x: MX, y: y + ch + 0.1, w: CW, h: 0.3, fontFace: FONT, fontSize: 10.5, italic: true, color: MUTED, align: "center", margin: 0 });

  card(s, { x: MX, y: 5.35, w: CW, h: 1.35, fill: LIME, noLine: true });
  s.addText("06 · OPERATING LAYER — HEAD OF PROGRAM OPS", { x: MX + 0.35, y: 5.5, w: CW - 0.7, h: 0.3, fontFace: FONT, fontSize: 10.5, bold: true, color: INK, charSpacing: 1.5, margin: 0 });
  s.addText("Decision Log · Integrated Release Calendar · release-level classification · Release Readiness Checklist · Delivery Health Snapshot.  Visibility and escalation across all three stages — decides none of them.", {
    x: MX + 0.35, y: 5.85, w: CW - 0.7, h: 0.7, fontFace: FONT, fontSize: 12.5, color: INK, margin: 0, valign: "top" });
  s.addNotes("Not an approval chain: no arrow represents permission being granted. The dotted lines into the Operating layer carry visibility and escalation, not consent.");
}

// ============================================================
// 5 — FIVE STRUCTURAL DECISIONS
// ============================================================
{
  const s = newSlide(WHITE);
  header(s, "What we've already decided", "Five structural decisions", { ts: 26 });
  const dec = [
    { t: "PO responsibilities split — mechanics to the EM", d: "The EM owns backlog health, ceremonies, estimation and delivery execution; the PM keeps the spec and its acceptance criteria. Shared, not transferred wholesale." },
    { t: "A single Head of Program Ops", d: "One consolidated role across three areas — enablement and coaching at the centre of gravity, not a secondary duty. Sustainable at our scale." },
    { t: "The PM balances all four product risks", d: "Value and viability owned outright; feasibility validated by the EM, usability through engaged design capacity — the PM accountable that both were addressed." },
    { t: "Direction Board as the direction layer", d: "Commercial domain expertise and C-level context formally in product governance. Sets strategy and priorities — never designs, specifies, or imposes dates." },
    { t: "Dates: a forecast, then a team commitment", d: "A forecast at Planning Window Stage 2; the commitment from PM + EM + engineers once the Spec is approved — never from a VP, Program Ops or the Board." },
  ];
  const y0 = 1.5, ch = 0.94, gap = 0.14;
  dec.forEach((d, i) => {
    const y = y0 + i * (ch + gap);
    card(s, { x: MX, y, w: CW, h: ch, fill: i % 2 ? WARM : WHITE });
    disc(s, MX + 0.26, y + (ch - 0.56) / 2, String(i + 1), 0.56);
    s.addText(d.t, { x: MX + 1.1, y: y + 0.12, w: 5.3, h: ch - 0.24, fontFace: FONT, fontSize: 14, bold: true, color: INK, margin: 0, valign: "middle" });
    s.addShape(p.ShapeType.line, { x: MX + 6.65, y: y + 0.18, w: 0, h: ch - 0.36, line: { color: HAIR, width: 1 } });
    s.addText(d.d, { x: MX + 6.9, y: y + 0.1, w: CW - 7.2, h: ch - 0.2, fontFace: FONT, fontSize: 12, color: INK_SOFT, margin: 0, valign: "middle" });
  });
  foot(s);
  s.addNotes("Decided, not proposed. Decision 3 was sharpened in Aug 2026: the PM balances all four risks rather than owning two and treating the rest as someone else's department.");
}

// ============================================================
// 6 — DIRECTION BOARD
// ============================================================
{
  const s = newSlide(WARM);
  header(s, "03 · Direction Side", "The Direction Board — sets direction, never solutions", { ts: 25 });
  const probs = [
    { t: "Domain expertise scarcity", d: "Affiliate-marketing know-how lives with commercial leaders — not something a PM absorbs in any realistic onboarding window. The Board brings it into governance without handing over execution." },
    { t: "Strategic fragmentation", d: "Five platforms, no single forum deciding where the organisation invests. Themes, markets and capital get decided once — not five times." },
    { t: "Cross-segment conflicts", d: "Competing priorities across engines resolved by one board with the full picture, not by whoever escalates loudest." },
  ];
  const cw = (CW - 0.8) / 3, y = 1.5, ch = 1.72;
  probs.forEach((pr, i) => {
    const x = MX + i * (cw + 0.4);
    card(s, { x, y, w: cw, h: ch, shadow: true });
    s.addText(pr.t, { x: x + 0.28, y: y + 0.2, w: cw - 0.56, h: 0.38, fontFace: FONT, fontSize: 13.5, bold: true, color: INK, margin: 0, valign: "top" });
    s.addText(pr.d, { x: x + 0.28, y: y + 0.62, w: cw - 0.56, h: ch - 0.8, fontFace: FONT, fontSize: 11, color: INK_SOFT, margin: 0, valign: "top" });
  });

  const y2 = 3.45, bh = 3.3, cw2 = (CW - 0.45) / 2;
  card(s, { x: MX, y: y2, w: cw2, h: bh });
  s.addText("THREE ARTEFACTS LEAVE THIS BLOCK — NOTHING ELSE", { x: MX + 0.3, y: y2 + 0.22, w: cw2 - 0.6, h: 0.3, fontFace: FONT, fontSize: 10.5, bold: true, color: MUTED, charSpacing: 1.5, margin: 0 });
  bullets(s, [
    "Annual written product strategy — with explicit non-goals.",
    "Quarterly ordered Product Priorities — capped at 2–3 active cross-team programmes.",
    "Bounded sign-offs: milestone-interruption consent, CAPEX sign-off, and the discovery investment decision (how much discovery to buy, and by when).",
    "Interrupting a priority in progress requires Board consent — this is what makes commitments real.",
  ], { x: MX + 0.3, y: y2 + 0.62, w: cw2 - 0.6, h: bh - 0.8, fs: 11.5, gap: 7 });

  card(s, { x: MX + cw2 + 0.45, y: y2, w: cw2, h: bh, fill: INK, noLine: true });
  const bx = MX + cw2 + 0.75;
  s.addText("THE CRITICAL BOUNDARY", { x: bx, y: y2 + 0.22, w: cw2 - 0.6, h: 0.3, fontFace: FONT, fontSize: 10.5, bold: true, color: LIME, charSpacing: 1.5, margin: 0 });
  s.addText([
    { text: "✓ Right\n", options: { bold: true, color: LIME, fontSize: 12, fontFace: FONT, breakLine: true } },
    { text: "“Our top priority is improving publisher monetisation across Yieldkit and digidip — and we will measure success by the change in publisher earnings per session.”", options: { color: WHITE, fontSize: 11.5, fontFace: FONT, italic: true } },
  ], { x: bx, y: y2 + 0.6, w: cw2 - 0.6, h: 1.05, margin: 0, valign: "top" });
  s.addText([
    { text: "✗ Wrong\n", options: { bold: true, color: CORAL, fontSize: 12, fontFace: FONT, breakLine: true } },
    { text: "“Build a real-time CPC widget on the advertiser dashboard by Q3.” Stakeholder-driven feature delivery in governance clothing.", options: { color: DIM, fontSize: 11.5, fontFace: FONT, italic: true } },
  ], { x: bx, y: y2 + 1.75, w: cw2 - 0.6, h: 0.95, margin: 0, valign: "top" });
  s.addText("Max 10 seats, full with no buffer · chaired by VP Product · if the Board is bypassed, by anyone, the model fails.", {
    x: bx, y: y2 + 2.72, w: cw2 - 0.6, h: 0.45, fontFace: FONT, fontSize: 11, bold: true, color: LIME, margin: 0, valign: "top" });
  foot(s);
  s.addNotes("The Board names an impact measure in the priority itself — without it, direction is stated but not what counts as having got there.");
}

// ============================================================
// 7 — THE DECISION STACK
// ============================================================
{
  const s = newSlide(WHITE);
  header(s, "02 · The Decision Stack", "Why are we building this?", { ts: 26 });
  s.addText("Four links from company strategy down to the metric a single L3 Spec is held to. Break any one of them and a Board conversation reduces to whichever case reads best in isolation.", {
    x: MX, y: 1.36, w: 11.4, h: 0.42, fontFace: FONT, fontSize: 12.5, color: INK_SOFT, margin: 0, valign: "top" });

  const links = [
    { t: "Company strategy", c: "ANNUAL", d: "Set at the off-site with its non-goals stated. Deliberately not quarterly — it is the thing everything below has to trace back to." },
    { t: "Value drivers", c: "ANNUAL", d: "The handful of levers we believe move the top line. Quality → eCPC → publisher revenue → gross profit is the shape of one, not a driver we have committed to." },
    { t: "L1 / L2 initiatives", c: "QUARTERLY", d: "The ordered priority list. An initiative earns its place by naming which value driver it moves — not by the revenue number attached to it." },
    { t: "L3 Specs", c: "PER INITIATIVE", d: "Each carries its own outcome-oriented success metric, plus the floors that metric may not be bought at the expense of." },
  ];
  const y0 = 1.95, ch = 0.84, gap = 0.12;
  links.forEach((l, i) => {
    const y = y0 + i * (ch + gap);
    card(s, { x: MX, y, w: CW, h: ch, fill: i % 2 ? WARM : WHITE });
    disc(s, MX + 0.24, y + (ch - 0.48) / 2, String(i + 1), 0.48);
    s.addText(l.t, { x: MX + 0.9, y: y + 0.08, w: 2.5, h: ch - 0.16, fontFace: FONT, fontSize: 13.5, bold: true, color: INK, margin: 0, valign: "middle" });
    chip(s, MX + 3.5, y + (ch - 0.26) / 2, 1.35, 0.26, l.c, INK, WHITE, 8.5);
    s.addShape(p.ShapeType.line, { x: MX + 5.05, y: y + 0.16, w: 0, h: ch - 0.32, line: { color: HAIR, width: 1 } });
    s.addText(l.d, { x: MX + 5.25, y: y + 0.08, w: CW - 5.45, h: ch - 0.16, fontFace: FONT, fontSize: 10.5, color: INK_SOFT, margin: 0, valign: "middle" });
  });

  s.addText("If the Board cannot name the value driver an initiative is meant to move, the case is not ready — that is a signal, not a formality to backfill afterwards.", {
    x: MX, y: 5.74, w: CW, h: 0.28, fontFace: FONT, fontSize: 11, italic: true, color: MUTED, align: "center", margin: 0 });

  card(s, { x: MX, y: 6.08, w: CW, h: 0.76, fill: LIME, noLine: true });
  s.addText("LINK 2 DOES NOT EXIST YET", { x: MX + 0.35, y: 6.16, w: 3.0, h: 0.22, fontFace: FONT, fontSize: 9.5, bold: true, color: INK, charSpacing: 1.5, margin: 0 });
  s.addText("We have no published set of value drivers connecting revenue, gross profit and EBITDA to levers a team can actually move. That is annual-strategy work with real data — September, VP Product with the CTO.", {
    x: MX + 0.35, y: 6.36, w: CW - 0.7, h: 0.44, fontFace: FONT, fontSize: 11, color: INK, margin: 0, valign: "top" });

  foot(s);
  s.addNotes("A different cut from the flow diagram and from L1–L5: the flow tracks how an initiative moves between the four sides, the hierarchy tracks who decides at which level, and this tracks why an initiative exists at all. Objectives are quarterly; the value drivers under them should change only at the annual off-site.");
}

// ============================================================
// 7 — THE BOARD LOOKS BACK AT ITSELF
// ============================================================
{
  const s = newSlide(WHITE);
  header(s, "New this quarter", "The Board checks its own hit rate", { ts: 26 });
  s.addText("A direction-setting body that never reviews its own past picks stays at the same level of judgement indefinitely. ~15 minutes on the quarterly agenda, in two parts.", {
    x: MX, y: 1.35, w: 11.4, h: 0.4, fontFace: FONT, fontSize: 13, italic: true, color: MUTED, margin: 0 });

  const cw = (CW - 0.45) / 2, y = 1.9, ch = 2.35;
  card(s, { x: MX, y, w: cw, h: ch, shadow: true });
  chip(s, MX + 0.3, y + 0.25, 1.5, 0.36, "PART 1", LIME, INK, 10);
  s.addText("Did it work?", { x: MX + 0.3, y: y + 0.72, w: cw - 0.6, h: 0.4, fontFace: FONT, fontSize: 17, bold: true, color: INK, margin: 0 });
  s.addText("For initiatives that shipped or hit a validation milestone last quarter: did it change user behaviour the way we expected? Not a status recap — a test of the initial assumptions. The Portfolio Kanban's validation verdict supplies the evidence.", {
    x: MX + 0.3, y: y + 1.18, w: cw - 0.6, h: ch - 1.35, fontFace: FONT, fontSize: 11.5, color: INK_SOFT, margin: 0, valign: "top" });

  card(s, { x: MX + cw + 0.45, y, w: cw, h: ch, shadow: true });
  chip(s, MX + cw + 0.75, y + 0.25, 1.5, 0.36, "PART 2", LIME, INK, 10);
  s.addText("Are we getting better at picking?", { x: MX + cw + 0.75, y: y + 0.72, w: cw - 0.6, h: 0.4, fontFace: FONT, fontSize: 17, bold: true, color: INK, margin: 0 });
  s.addText("Two or three priorities chosen two or three quarters ago, revisited with their outcome verdicts and CAPEX value-realisation line side by side. About the Board's own judgement — not team accountability.",
    { x: MX + cw + 0.75, y: y + 1.18, w: cw - 0.6, h: ch - 1.35, fontFace: FONT, fontSize: 11.5, color: INK_SOFT, margin: 0, valign: "top" });

  // three questions
  const qs = [
    { q: "Did it have the impact we expected?" },
    { q: "Was the reasoning sound given what we knew at the time?", hero: true },
    { q: "What would we look at earlier next time?" },
  ];
  const qy = 4.5, qw = (CW - 0.8) / 3, qh = 1.55;
  qs.forEach((q, i) => {
    const x = MX + i * (qw + 0.4);
    card(s, { x, y: qy, w: qw, h: qh, fill: q.hero ? INK : WARM, noLine: q.hero });
    disc(s, x + 0.28, qy + 0.28, String(i + 1), 0.46, q.hero ? LIME : INK, q.hero ? INK : LIME);
    s.addText(q.q, { x: x + 0.28, y: qy + 0.82, w: qw - 0.56, h: 0.6, fontFace: FONT, fontSize: 12.5, bold: true, color: q.hero ? WHITE : INK, margin: 0, valign: "top" });
  });
  s.addText("Question 2 matters most and is the one most easily skipped — read from the Decision Log entry, not reconstructed from memory. Grading only on outcomes reliably teaches a group to stop making bold bets: the safe pick always has the better hit rate.", {
    x: MX, y: 6.2, w: CW, h: 0.6, fontFace: FONT, fontSize: 11, italic: true, color: MUTED, margin: 0, valign: "top" });
  foot(s);
  s.addNotes("Added Aug 2026 on Petra Wille's input. Deliberately the one agenda item that doesn't end in an approval — the rule exists to keep status reporting out, not reflection.");
}

// ============================================================
// 8 — PLANNING SIDE / DISCOVERY: TWO LEVELS
// ============================================================
{
  const s = newSlide(WARM);
  header(s, "04 · Discovery Side", "Discovery runs at two depths, either side of the Board", { ts: 25 });
  s.addText("Conflating them is what makes the flow hard to read — and sending an unqualified idea into deep discovery is the most common way capacity gets wasted.", {
    x: MX, y: 1.32, w: CW, h: 0.35, fontFace: FONT, fontSize: 12.5, italic: true, color: MUTED, margin: 0 });

  const cw = (CW - 1.15) / 2, y = 1.78, ch = 3.0;
  // Level 1
  card(s, { x: MX, y, w: cw, h: ch, shadow: true });
  chip(s, MX + 0.3, y + 0.25, 2.35, 0.38, "LEVEL 1 · PM ONLY", WARM, INK, 10);
  s.addText("Qualification", { x: MX + 0.3, y: y + 0.75, w: cw - 0.6, h: 0.42, fontFace: FONT, fontSize: 18, bold: true, color: INK, margin: 0 });
  s.addText("Before the Direction Board", { x: MX + 0.3, y: y + 1.15, w: cw - 0.6, h: 0.3, fontFace: FONT, fontSize: 11.5, italic: true, color: MUTED, margin: 0 });
  bullets(s, [
    "Understand problem, market, competitive picture well enough to judge whether it's worth investing in at all.",
    "Deliberately shallow — no prototypes, no deep technical design.",
    "Ends with a qualified Opportunity carrying a case: value, rough effort, and cost to run the result.",
  ], { x: MX + 0.3, y: y + 1.5, w: cw - 0.6, h: ch - 1.65, fs: 11, gap: 6 });

  // arrow with board gate
  const ax = MX + cw + 0.08;
  s.addShape(p.ShapeType.roundRect, { x: ax, y: y + 0.75, w: 0.95, h: 1.3, rectRadius: 0.1, fill: { color: INK }, line: { type: "none" } });
  s.addText("BOARD\nBUYS\nDISCOVERY", { x: ax, y: y + 0.75, w: 0.95, h: 1.3, fontFace: FONT, fontSize: 9, bold: true, color: LIME, align: "center", valign: "middle", margin: 0 });
  s.addText("→", { x: ax, y: y + 2.1, w: 0.95, h: 0.4, fontFace: FONT, fontSize: 18, bold: true, color: BORDER, align: "center", margin: 0 });

  // Level 2
  const x2 = MX + cw + 1.15;
  card(s, { x: x2, y, w: cw, h: ch, shadow: true });
  chip(s, x2 + 0.3, y + 0.25, 2.7, 0.38, "LEVEL 2 · PM + TEAM", LIME, INK, 10);
  s.addText("Deep discovery", { x: x2 + 0.3, y: y + 0.75, w: cw - 0.6, h: 0.42, fontFace: FONT, fontSize: 18, bold: true, color: INK, margin: 0 });
  s.addText("After the Board decides to invest", { x: x2 + 0.3, y: y + 1.15, w: cw - 0.6, h: 0.3, fontFace: FONT, fontSize: 11.5, italic: true, color: MUTED, margin: 0 });
  bullets(s, [
    "Team Discovery Flow: experiments against the Four Risks, prototypes, usability validation, Tech Discovery for feasibility.",
    "WIP-limited to one Opportunity per team — discovery is thinking work.",
    "Produces the L3 Spec, and is what the Quarterly Planning Window plans against.",
  ], { x: x2 + 0.3, y: y + 1.5, w: cw - 0.6, h: ch - 1.65, fs: 11, gap: 6 });

  // outcome band
  card(s, { x: MX, y: 5.0, w: CW, h: 1.7, fill: INK, noLine: true });
  s.addText("OUTPUT · OUTCOME · IMPACT — DEFINED ONCE, RELIED ON EVERYWHERE", { x: MX + 0.35, y: 5.15, w: CW - 0.7, h: 0.3, fontFace: FONT, fontSize: 10.5, bold: true, color: LIME, charSpacing: 1.5, margin: 0 });
  const oc = [
    { t: "Output — what we ship", d: "A feature, an integration, a screen. We control it." },
    { t: "Outcome — changed behaviour", d: "A measurable change in what people do. We influence it. Teams are held to this." },
    { t: "Impact — the business result", d: "Revenue, retention, churn, cost. We only observe it. The Board names this." },
  ];
  const ow = (CW - 0.7 - 0.8) / 3;
  oc.forEach((o, i) => {
    const x = MX + 0.35 + i * (ow + 0.4);
    s.addText(o.t, { x, y: 5.5, w: ow, h: 0.32, fontFace: FONT, fontSize: 12.5, bold: true, color: WHITE, margin: 0 });
    s.addText(o.d, { x, y: 5.84, w: ow, h: 0.72, fontFace: FONT, fontSize: 10.5, color: DIM, margin: 0, valign: "top" });
  });
  foot(s);
  s.addNotes("A team judged on impact alone is being judged on something it does not control. Seiden's definition: an outcome is a change in human behaviour that drives business results.");
}

// ============================================================
// 9 — THE THREE DISCOVERY BOARDS (telescoping)
// ============================================================
{
  const s = newSlide(WHITE);
  header(s, "04.1 · Product Discovery", "Three boards, telescoping from raw idea to requirements", { ts: 25 });
  s.addText("One tool of record — Jira Product Discovery — with a Portfolio view by engine and a Team view by delivery team. Same items, two lenses.", {
    x: MX, y: 1.32, w: CW, h: 0.32, fontFace: FONT, fontSize: 12, italic: true, color: MUTED, margin: 0 });

  // ---- helper to draw a board row ----
  function boardRow(y, h, num, name, sub, stages, opts = {}) {
    card(s, { x: MX, y, w: CW, h, fill: opts.fill ?? WHITE, line: HAIR, shadow: !opts.flat });
    disc(s, MX + 0.28, y + 0.26, num, 0.46, opts.discFill ?? LIME, opts.discInk ?? INK);
    s.addText(name, { x: MX + 0.88, y: y + 0.18, w: 2.9, h: 0.34, fontFace: FONT, fontSize: 14, bold: true, color: INK, margin: 0 });
    s.addText(sub, { x: MX + 0.88, y: y + 0.5, w: 3.1, h: 0.3, fontFace: FONT, fontSize: 10, italic: true, color: MUTED, margin: 0 });
    // stage chips
    const sx = MX + 4.15, avail = CW - 4.4;
    const n = stages.length, gap = 0.12;
    const sw = (avail - gap * (n - 1)) / n;
    stages.forEach((st, i) => {
      const x = sx + i * (sw + gap);
      const term = st.term;
      s.addShape(p.ShapeType.roundRect, { x, y: y + 0.22, w: sw, h: 0.52, rectRadius: 0.08,
        fill: { color: term ? "F7E4E4" : (st.hero ? LIME : WARM) }, line: { type: "none" } });
      s.addText(st.t, { x: x + 0.04, y: y + 0.22, w: sw - 0.08, h: 0.52, fontFace: FONT, fontSize: 8.8,
        bold: st.hero || term, color: term ? CORAL : INK, align: "center", valign: "middle", margin: 0 });
      if (i < n - 1 && !stages[i + 1].term)
        s.addText("›", { x: x + sw, y: y + 0.22, w: gap, h: 0.52, fontFace: FONT, fontSize: 12, bold: true, color: BORDER, align: "center", valign: "middle", margin: 0 });
    });
  }

  boardRow(1.72, 0.98, "01", "Idea Board", "Filters against strategy before capacity is spent",
    [{ t: "Ideas" }, { t: "In Assessment" }, { t: "Qualified", hero: true }, { t: "Trash", term: true }]);
  boardRow(2.86, 0.98, "02", "Portfolio Kanban", "VP Product level — where does each Opportunity stand",
    [{ t: "Qualified" }, { t: "in Discovery", hero: true }, { t: "in Delivery" }, { t: "in Validation" }, { t: "in Sunsetting" }], { fill: WARM });
  boardRow(4.0, 0.98, "03", "Team Discovery Flow", "The zoom-in on “in Discovery” — team level",
    [{ t: "Context &\nProblem Def." }, { t: "Problem\nValidation" }, { t: "Ideation &\nSolutioning" }, { t: "Solution\nValidation" }, { t: "Synthesis &\nRequirements", hero: true }]);

  // touchpoints, placed inside the Idea Board row under the chips
  s.addText("① strategy filter at intake", { x: MX + 4.15, y: 2.44, w: 3.0, h: 0.22, fontFace: FONT, fontSize: 8.5, bold: true, color: LILAC, margin: 0 });
  s.addText("② Big Rock → Direction Board sign-off", { x: MX + 8.0, y: 2.44, w: 3.6, h: 0.22, fontFace: FONT, fontSize: 8.5, bold: true, color: LILAC, align: "right", margin: 0 });
  s.addText("Synthesis output is what the L3 Spec is built from — not a fresh restatement", { x: MX + 4.15, y: 5.03, w: CW - 4.4, h: 0.26, fontFace: FONT, fontSize: 9.5, italic: true, color: MUTED, margin: 0 });

  card(s, { x: MX, y: 5.42, w: CW, h: 1.28, fill: INK, noLine: true });
  s.addText("ANTI-STAGE-GATE GUARDRAILS — THE BOARDS VISUALISE FLOW, THEY DO NOT GATE IT", { x: MX + 0.35, y: 5.56, w: CW - 0.7, h: 0.28, fontFace: FONT, fontSize: 10, bold: true, color: LIME, charSpacing: 1.2, margin: 0 });
  const gr = [
    { t: "WIP limit is the flow control", d: "One Opportunity in active discovery per team — not gate approvals. Constrain work-in-progress, not transitions." },
    { t: "A PM may skip stages", d: "Where prior evidence exists, move straight to the open questions. A typical path, not a mandatory sequence." },
    { t: "Watch item", d: "If a transition starts behaving like a formal approval, the guardrail has been crossed and the model needs pulling back." },
  ];
  const gw = (CW - 0.7 - 0.8) / 3;
  gr.forEach((g, i) => {
    const x = MX + 0.35 + i * (gw + 0.4);
    s.addText(g.t, { x, y: 5.88, w: gw, h: 0.26, fontFace: FONT, fontSize: 11.5, bold: true, color: WHITE, margin: 0 });
    s.addText(g.d, { x, y: 6.14, w: gw, h: 0.5, fontFace: FONT, fontSize: 10, color: DIM, margin: 0, valign: "top" });
  });
  foot(s);
  s.addNotes("Trash is a first-class, valid terminal outcome — killing an idea early is the point of the board. Two Jira statuses still need adding: in Validation and in Sunsetting.");
}

// ============================================================
// 10 — ASSESSMENT CHECKLIST + THRESHOLD RULE
// ============================================================
{
  const s = newSlide(WARM);
  header(s, "04.1 · Qualifying an idea", "Assess it, then decide who needs to be involved", { ts: 25 });

  const cw = (CW - 0.45) / 2, y = 1.5, ch = 5.35;
  // ---------- checklist ----------
  card(s, { x: MX, y, w: cw, h: ch, shadow: true });
  s.addText("OPPORTUNITY ASSESSMENT CHECKLIST", { x: MX + 0.3, y: y + 0.2, w: cw - 0.6, h: 0.26, fontFace: FONT, fontSize: 10.5, bold: true, color: MUTED, charSpacing: 1.4, margin: 0 });
  s.addText("Applied at “In Assessment” → “Qualified”. Prompts for the PM's judgement, not a scoring rubric.", {
    x: MX + 0.3, y: y + 0.48, w: cw - 0.6, h: 0.28, fontFace: FONT, fontSize: 10, italic: true, color: MUTED, margin: 0 });

  const groups = [
    { g: "Problem & Risk", q: "Q1–3",
      items: ["1 · Underlying assumptions — do we understand the customer problem?", "2 · Are we positioned to validate them, and what would it take?", "3 · How dangerous are the assumptions?"] },
    { g: "Worth pursuing?", q: "Q4", kill: true,
      items: ["4 · Is there any business potential, and how big might it be?"] },
    { g: "Effort vs. Value trade-off", q: "Q5–8",
      items: ["5 · Possible solution — is the effort-to-impact ratio promising?", "6 · What is the opportunity cost of doing nothing?", "7 · Can we generate incremental value?", "8 · Can we partner to reduce cost or maximise impact?"] },
  ];
  const ROW = 0.235;
  let gy = y + 0.85;
  groups.forEach(gp => {
    const gh = 0.44 + gp.items.length * ROW + (gp.kill ? 0.26 : 0.06);
    card(s, { x: MX + 0.3, y: gy, w: cw - 0.6, h: gh, fill: gp.kill ? INK : WARM, noLine: true, r: 0.08 });
    s.addText([{ text: gp.g + "  ", options: { bold: true, fontSize: 11, color: gp.kill ? WHITE : INK, fontFace: FONT } },
      { text: gp.q, options: { fontSize: 9.5, color: gp.kill ? LIME : MUTED, fontFace: FONT, bold: true } }],
      { x: MX + 0.46, y: gy + 0.08, w: cw - 1.85, h: 0.26, margin: 0, valign: "middle" });
    if (gp.kill) chip(s, MX + cw - 1.72, gy + 0.09, 1.26, 0.26, "HARD KILL GATE", CORAL, WHITE, 8.2);
    gp.items.forEach((it, i) => {
      s.addText(it, { x: MX + 0.46, y: gy + 0.4 + i * ROW, w: cw - 0.86, h: ROW, fontFace: FONT, fontSize: 9.6,
        color: gp.kill ? DIM : INK_SOFT, margin: 0, valign: "middle" });
    });
    if (gp.kill) s.addText("A negative answer kills the idea immediately — the checklist short-circuits, no further assessment.", {
      x: MX + 0.46, y: gy + 0.4 + ROW, w: cw - 0.86, h: 0.24, fontFace: FONT, fontSize: 9, italic: true, color: LIME, margin: 0, valign: "middle" });
    gy += gh + 0.13;
  });
  s.addText("Deliberately not grouped by the Four Risks — at this stage there is usually no solution yet to judge usability or feasibility against. Pre-solution triage.", {
    x: MX + 0.3, y: gy + 0.02, w: cw - 0.6, h: 0.5, fontFace: FONT, fontSize: 9.3, italic: true, color: MUTED, margin: 0, valign: "top" });

  // ---------- threshold rule ----------
  const x2 = MX + cw + 0.45;
  card(s, { x: x2, y, w: cw, h: ch, fill: INK, noLine: true });
  s.addText("THE THRESHOLD RULE", { x: x2 + 0.3, y: y + 0.2, w: cw - 0.6, h: 0.26, fontFace: FONT, fontSize: 10.5, bold: true, color: LIME, charSpacing: 1.4, margin: 0 });
  s.addText("The single rule that decides when the Direction Board is involved in Discovery.", {
    x: x2 + 0.3, y: y + 0.48, w: cw - 0.6, h: 0.28, fontFace: FONT, fontSize: 10, italic: true, color: DIM, margin: 0 });

  card(s, { x: x2 + 0.3, y: y + 0.85, w: cw - 0.6, h: 1.02, fill: LIME, noLine: true });
  s.addText("BIG ROCK", { x: x2 + 0.48, y: y + 0.95, w: 2.0, h: 0.28, fontFace: FONT, fontSize: 12.5, bold: true, color: INK, charSpacing: 1, margin: 0 });
  s.addText("crosses team boundaries   OR   exceeds 25% of the team's total capacity", {
    x: x2 + 0.48, y: y + 1.25, w: cw - 0.96, h: 0.52, fontFace: FONT, fontSize: 11.5, bold: true, color: INK, margin: 0, valign: "top" });
  s.addText("An OR, not an AND — either alone is enough. The 25% test is a share of capacity, not a calendar duration.", {
    x: x2 + 0.3, y: y + 1.95, w: cw - 0.6, h: 0.4, fontFace: FONT, fontSize: 9.5, italic: true, color: MUTED, margin: 0, valign: "top" });

  const paths = [
    { t: "Big Rock → Board sign-off first", hero: true,
      d: "Routed to “New Opportunity for Sign-off” before the team commits any discovery capacity. The Board settles go/no-go, how much capacity, and by when results are due — a Big Rock does not quietly absorb discovery time and get ratified afterwards." },
    { t: "Below the threshold → the PM proceeds",
      d: "No gate to clear, no meeting to book. The Opportunity is simply visible on the Portfolio Kanban. Visibility is not sign-off — being on the board is transparency, not a request for approval." },
  ];
  let py = y + 2.42;
  paths.forEach(pa => {
    const ph = 1.16;
    card(s, { x: x2 + 0.3, y: py, w: cw - 0.6, h: ph, fill: CARD_DK, line: pa.hero ? LIME : LINE_DK });
    s.addText(pa.t, { x: x2 + 0.46, y: py + 0.11, w: cw - 0.92, h: 0.28, fontFace: FONT, fontSize: 11.5, bold: true, color: pa.hero ? LIME : WHITE, margin: 0 });
    s.addText(pa.d, { x: x2 + 0.46, y: py + 0.39, w: cw - 0.92, h: ph - 0.5, fontFace: FONT, fontSize: 9.3, color: DIM, margin: 0, valign: "top" });
    py += ph + 0.14;
  });
  s.addText("Rocks · Pebbles · Sand — a few large initiatives, some medium, a steady flow of small work. Only the Rocks trigger sign-off; Pebbles and Sand stay team-local.", {
    x: x2 + 0.3, y: py + 0.02, w: cw - 0.6, h: 0.5, fontFace: FONT, fontSize: 9.3, italic: true, color: DIM, margin: 0, valign: "top" });
  foot(s);
  s.addNotes("Failing the checklist moves the idea to Trash with a documented rationale, so the decision is traceable and doesn't get quietly re-litigated later.");
}

// ============================================================
// 11 — TEAM DISCOVERY FLOW: DOUBLE DIAMOND + TWO PARTS
// ============================================================
{
  const s = newSlide(WHITE);
  header(s, "04.1 · Team Discovery Flow", "Broad then narrow, twice — on two tracks at once", { ts: 25 });
  s.addText("The Double Diamond: diverge before you converge, once in the problem space and once in the solution space. The two Validation stages are where each diamond closes.", {
    x: MX, y: 1.32, w: CW, h: 0.32, fontFace: FONT, fontSize: 12, italic: true, color: MUTED, margin: 0 });

  // diamond band
  const dy = 1.78, dh = 1.65;
  card(s, { x: MX, y: dy, w: CW, h: dh, fill: WARM, noLine: true });
  const dw = (CW - 0.7) / 2;
  ["PROBLEM SPACE", "SOLUTION SPACE"].forEach((lab, i) => {
    const x = MX + 0.35 + i * dw;
    s.addText(lab, { x, y: dy + 0.14, w: dw - 0.2, h: 0.26, fontFace: FONT, fontSize: 9.5, bold: true, color: MUTED, charSpacing: 1.3, align: "center", margin: 0 });
    // diamond shape
    s.addShape(p.ShapeType.diamond, { x: x + dw / 2 - 0.85, y: dy + 0.44, w: 1.7, h: 0.62,
      fill: { color: WHITE }, line: { color: i === 0 ? LILAC : LIME, width: 2 } });
    s.addText(i === 0 ? "diverge → converge" : "diverge → converge", { x: x + dw / 2 - 0.85, y: dy + 0.44, w: 1.7, h: 0.62,
      fontFace: FONT, fontSize: 8, italic: true, color: MUTED, align: "center", valign: "middle", margin: 0 });
  });
  const stages = ["Context &\nProblem Definition", "Problem\nValidation", "Ideation &\nSolutioning", "Solution\nValidation", "Synthesis &\nRequirements"];
  const stw = (CW - 0.7 - 0.4) / 5;
  stages.forEach((st, i) => {
    const x = MX + 0.35 + i * (stw + 0.1);
    const val = i === 1 || i === 3;
    s.addShape(p.ShapeType.roundRect, { x, y: dy + 1.14, w: stw, h: 0.4, rectRadius: 0.07,
      fill: { color: val ? INK : WHITE }, line: val ? { type: "none" } : { color: BORDER, width: 1 } });
    s.addText(st.replace("\n", " "), { x: x + 0.03, y: dy + 1.14, w: stw - 0.06, h: 0.4, fontFace: FONT, fontSize: 8.2,
      bold: val, color: val ? LIME : INK, align: "center", valign: "middle", margin: 0 });
  });

  // two tracks
  const ty = 3.68, th = 1.95, tw = (CW - 0.45) / 2;
  const tracks = [
    { t: "Product Discovery", who: "Led by the PM", risks: "Value · Business Viability",
      d: "Is the problem worth solving, and does the solution work for the business? Validated through customer and market research and the business case.", c: LILAC },
    { t: "Tech Discovery", who: "Led by the EM — hands-on work delegable to an engineer", risks: "Feasibility",
      d: "Technical feasibility, architecture, and the risks that come with building it. The EM stays accountable regardless of who does the assessment.", c: LIME },
  ];
  tracks.forEach((tr, i) => {
    const x = MX + i * (tw + 0.45);
    card(s, { x, y: ty, w: tw, h: th, shadow: true });
    s.addShape(p.ShapeType.rect, { x: x + 0.3, y: ty + 0.28, w: 0.06, h: 0.42, fill: { color: tr.c }, line: { type: "none" } });
    s.addText(tr.t, { x: x + 0.5, y: ty + 0.24, w: tw - 0.8, h: 0.32, fontFace: FONT, fontSize: 15, bold: true, color: INK, margin: 0 });
    s.addText(tr.who, { x: x + 0.5, y: ty + 0.56, w: tw - 0.8, h: 0.26, fontFace: FONT, fontSize: 10, italic: true, color: MUTED, margin: 0 });
    chip(s, x + 0.3, ty + 0.92, Math.min(tw - 0.6, 3.3), 0.34, tr.risks, WARM, INK, 10);
    s.addText(tr.d, { x: x + 0.3, y: ty + 1.34, w: tw - 0.6, h: th - 1.48, fontFace: FONT, fontSize: 10.5, color: INK_SOFT, margin: 0, valign: "top" });
  });
  s.addText("Not sequential phases handed from one role to the other — two tracks on the same Opportunity, run in the same discovery window, converging on one L3 Spec.", {
    x: MX, y: 5.72, w: CW, h: 0.3, fontFace: FONT, fontSize: 11, italic: true, color: MUTED, align: "center", margin: 0 });

  card(s, { x: MX, y: 6.06, w: CW, h: 0.64, fill: INK, noLine: true });
  s.addText([
    { text: "Tech Discovery belongs to the L3 Spec, before any Epic.  ", options: { bold: true, color: LIME, fontSize: 11.5, fontFace: FONT } },
    { text: "Feasibility is validated inside Discovery, not deferred to Delivery — no Epic begins on a Spec whose feasibility is still an open question.  ", options: { color: DIM, fontSize: 11.5, fontFace: FONT } },
    { text: "WIP limit: one Opportunity in active discovery per team.", options: { bold: true, color: WHITE, fontSize: 11.5, fontFace: FONT } },
  ], { x: MX + 0.35, y: 6.06, w: CW - 0.7, h: 0.64, margin: 0, valign: "middle" });
  foot(s);
  s.addNotes("PM owns the problem space — building the right thing. EM owns the solution space — building it right. Same split as the Four Risks vocabulary, stated as the underlying principle.");
}

// ============================================================
// 12 — EVIDENCE DISCIPLINE: GOING IN, AND COMING OUT
// ============================================================
{
  const s = newSlide(WARM);
  header(s, "04.1 · Evidence discipline", "Hypotheses going in, verdicts coming out", { ts: 25 });
  s.addText("Discovery runs on hypotheses, not opinions — state what you expect to be true, then run the cheapest experiment that could prove it wrong.", {
    x: MX, y: 1.32, w: CW, h: 0.32, fontFace: FONT, fontSize: 12, italic: true, color: MUTED, margin: 0 });

  const cw = (CW - 0.45) / 2, y = 1.78, ch = 4.9;

  // LEFT — going in
  card(s, { x: MX, y, w: cw, h: ch, shadow: true });
  chip(s, MX + 0.3, y + 0.24, 2.2, 0.34, "BEFORE WE BUILD", INK, LIME, 9.5);
  s.addText("How confident are we, really?", { x: MX + 0.3, y: y + 0.7, w: cw - 0.6, h: 0.38, fontFace: FONT, fontSize: 15.5, bold: true, color: INK, margin: 0 });

  s.addText("EVIDENCE SCALE", { x: MX + 0.3, y: y + 1.16, w: cw - 0.6, h: 0.24, fontFace: FONT, fontSize: 9.5, bold: true, color: MUTED, charSpacing: 1.2, margin: 0 });
  const scale = ["no evidence", "low evidence", "high evidence", "proof"];
  const scw = (cw - 0.6 - 0.24) / 4;
  scale.forEach((sc, i) => {
    const x = MX + 0.3 + i * (scw + 0.08);
    const shade = ["F0F1EC", "E4E8CF", "EDF5A8", LIME][i];
    s.addShape(p.ShapeType.roundRect, { x, y: y + 1.42, w: scw, h: 0.42, rectRadius: 0.07, fill: { color: shade }, line: { type: "none" } });
    s.addText(sc, { x: x + 0.02, y: y + 1.42, w: scw - 0.04, h: 0.42, fontFace: FONT, fontSize: 8.8, bold: i === 3, color: INK, align: "center", valign: "middle", margin: 0 });
    if (i < 3) s.addText("›", { x: x + scw, y: y + 1.42, w: 0.08, h: 0.42, fontFace: FONT, fontSize: 10, color: BORDER, align: "center", valign: "middle", margin: 0 });
  });
  s.addText("A prompt for honesty — it forces a PM to say out loud how much a claim is actually backed. Discovery work moves a hypothesis up this scale.", {
    x: MX + 0.3, y: y + 1.92, w: cw - 0.6, h: 0.44, fontFace: FONT, fontSize: 10, italic: true, color: MUTED, margin: 0, valign: "top" });

  s.addText("THREE EVIDENCE SOURCES — NOT EQUAL", { x: MX + 0.3, y: y + 2.44, w: cw - 0.6, h: 0.24, fontFace: FONT, fontSize: 9.5, bold: true, color: MUTED, charSpacing: 1.2, margin: 0 });
  const srcs = [
    { t: "Data", d: "Highest confidence", c: LIME },
    { t: "User Feedback", d: "Direct, qualitative", c: "E4E8CF" },
    { t: "Gut Feeling", d: "Where evidence begins — not where a decision rests", c: "F0F1EC" },
  ];
  srcs.forEach((sc, i) => {
    const yy = y + 2.72 + i * 0.46;
    s.addShape(p.ShapeType.roundRect, { x: MX + 0.3, y: yy, w: cw - 0.6, h: 0.4, rectRadius: 0.07, fill: { color: sc.c }, line: { type: "none" } });
    s.addText([{ text: sc.t + "   ", options: { bold: true, fontSize: 11, color: INK, fontFace: FONT } },
      { text: sc.d, options: { fontSize: 9.5, color: INK_SOFT, fontFace: FONT } }],
      { x: MX + 0.48, y: yy, w: cw - 0.96, h: 0.4, margin: 0, valign: "middle" });
  });
  s.addText("The point of Discovery is to move a claim off gut feel and onto data or direct user feedback before committing capacity.", {
    x: MX + 0.3, y: y + ch - 0.72, w: cw - 0.6, h: 0.55, fontFace: FONT, fontSize: 10, italic: true, color: MUTED, margin: 0, valign: "top" });

  // RIGHT — coming out
  const x2 = MX + cw + 0.45;
  card(s, { x: x2, y, w: cw, h: ch, fill: INK, noLine: true });
  chip(s, x2 + 0.3, y + 0.24, 2.4, 0.34, "AFTER WE SHIPPED", LIME, INK, 9.5);
  s.addText("Did the behaviour actually change?", { x: x2 + 0.3, y: y + 0.7, w: cw - 0.6, h: 0.38, fontFace: FONT, fontSize: 15.5, bold: true, color: WHITE, margin: 0 });

  const steps = [
    { t: "Hypothesis, set on entry", d: "“If we do X, customers will do more of Y, which produces Z.” Fixed before the work starts, so the yardstick can't be lowered to match the result." },
    { t: "Measurable outcome definition", d: "Derived from the hypothesis — the specific behavioural metrics that would show the change did or did not happen." },
    { t: "A verdict, naming the behaviour", d: "Confirmed · partially confirmed · refuted. “Publishers checked projected earnings 30% more often” is a verdict; “page traffic rose 30%” is not." },
  ];
  let sy2 = y + 1.2;
  steps.forEach((st, i) => {
    const sh = 0.80;
    s.addShape(p.ShapeType.roundRect, { x: x2 + 0.3, y: sy2, w: cw - 0.6, h: sh, rectRadius: 0.08, fill: { color: CARD_DK }, line: { color: LINE_DK, width: 1 } });
    disc(s, x2 + 0.45, sy2 + 0.14, String(i + 1), 0.32, LIME, INK);
    s.addText(st.t, { x: x2 + 0.88, y: sy2 + 0.09, w: cw - 1.18, h: 0.24, fontFace: FONT, fontSize: 11, bold: true, color: WHITE, margin: 0 });
    s.addText(st.d, { x: x2 + 0.88, y: sy2 + 0.33, w: cw - 1.18, h: 0.42, fontFace: FONT, fontSize: 9, color: DIM, margin: 0, valign: "top" });
    sy2 += sh + 0.08;
  });

  s.addText("A REFUTED VERDICT IS A SUCCESSFUL VALIDATION — IT ROUTES TO SUNSETTING", { x: x2 + 0.3, y: sy2 + 0.02, w: cw - 0.6, h: 0.22, fontFace: FONT, fontSize: 8.8, bold: true, color: LIME, charSpacing: 0.8, margin: 0 });
  const outs = [{ t: "Iterate", d: "adjust & re-test" }, { t: "Pivot", d: "different approach" }, { t: "Retire", d: "sunset the feature" }];
  const ow = (cw - 0.6 - 0.3) / 3;
  outs.forEach((o, i) => {
    const x = x2 + 0.3 + i * (ow + 0.15);
    s.addShape(p.ShapeType.roundRect, { x, y: sy2 + 0.26, w: ow, h: 0.48, rectRadius: 0.08, fill: { color: CARD_DK }, line: { color: LINE_DK, width: 1 } });
    s.addText(o.t, { x, y: sy2 + 0.29, w: ow, h: 0.22, fontFace: FONT, fontSize: 10.5, bold: true, color: WHITE, align: "center", margin: 0 });
    s.addText(o.d, { x, y: sy2 + 0.5, w: ow, h: 0.2, fontFace: FONT, fontSize: 8.2, color: DIM, align: "center", margin: 0 });
  });
  s.addText("A decision point, not deletion. PM accountable; VP Engineering consulted.", {
    x: x2 + 0.3, y: sy2 + 0.78, w: cw - 0.6, h: 0.24, fontFace: FONT, fontSize: 9, italic: true, color: DIM, margin: 0, valign: "top" });
  foot(s);
  s.addNotes("Two frameworks worth a team workshop rather than wholesale adoption: KPI Trees (Petra Wille) for how metrics connect to company goals, and HEART for picking them — Task Success tends to be the most concretely useful of the five.");
}

// ============================================================
// 13 — OUTCOME METRICS: SUCCESS METRICS AND FLOORS
// ============================================================
{
  const s = newSlide(WHITE);
  header(s, "04.1 · Outcome metrics", "Two sets of metrics — and one we never optimise", { ts: 25 });
  s.addText("Both are defined by the PM in every L3 Spec. Naming only the first is how a team ships a win that quietly costs more than it earns.", {
    x: MX, y: 1.3, w: CW, h: 0.32, fontFace: FONT, fontSize: 12, italic: true, color: MUTED, margin: 0 });

  const cw = (CW - 0.45) / 2, y = 1.66, ch = 2.56;

  // ---- success metrics ----
  card(s, { x: MX, y, w: cw, h: ch, shadow: true });
  chip(s, MX + 0.3, y + 0.22, 2.5, 0.32, "WHAT WE OPTIMISE FOR", LIME, INK, 9);
  s.addText("Success metrics", { x: MX + 0.3, y: y + 0.62, w: cw - 0.6, h: 0.36, fontFace: FONT, fontSize: 16.5, bold: true, color: INK, margin: 0 });
  s.addText("Outcome-oriented — a claim about changed behaviour that serves the goal, not a proxy that can be satisfied without anyone being better off.", {
    x: MX + 0.3, y: y + 1.0, w: cw - 0.6, h: 0.5, fontFace: FONT, fontSize: 11, color: INK_SOFT, margin: 0, valign: "top" });
  s.addText([
    { text: "✓  ", options: { bold: true, color: INK, fontSize: 11, fontFace: FONT } },
    { text: "“Users completed X more often, which drives Y”", options: { color: INK, fontSize: 11, fontFace: FONT, italic: true, breakLine: true } },
    { text: "✗  ", options: { bold: true, color: MUTED, fontSize: 11, fontFace: FONT } },
    { text: "“More traffic on the page”", options: { color: MUTED, fontSize: 11, fontFace: FONT, italic: true } },
  ], { x: MX + 0.3, y: y + 1.56, w: cw - 0.6, h: 0.5, margin: 0, valign: "top" });
  s.addText("A metric that could go up while the underlying problem stays unsolved is not a success metric yet.", {
    x: MX + 0.3, y: y + 2.12, w: cw - 0.6, h: 0.4, fontFace: FONT, fontSize: 10, bold: true, color: INK, margin: 0, valign: "top" });

  // ---- floors ----
  const x2 = MX + cw + 0.45;
  card(s, { x: x2, y, w: cw, h: ch, shadow: true });
  chip(s, x2 + 0.3, y + 0.22, 2.6, 0.32, "WHAT WE MUST NOT BREAK", LILAC, WHITE, 9);
  s.addText("Metrics that must not degrade", { x: x2 + 0.3, y: y + 0.62, w: cw - 0.6, h: 0.36, fontFace: FONT, fontSize: 16.5, bold: true, color: INK, margin: 0 });
  s.addText("The floors this initiative may not buy its success with. Named with the value each must stay above — monitored, never optimised.", {
    x: x2 + 0.3, y: y + 1.0, w: cw - 0.6, h: 0.5, fontFace: FONT, fontSize: 11, color: INK_SOFT, margin: 0, valign: "top" });
  s.addShape(p.ShapeType.roundRect, { x: x2 + 0.3, y: y + 1.54, w: cw - 0.6, h: 0.5, rectRadius: 0.07, fill: { color: WARM }, line: { type: "none" } });
  s.addText("“Existing-customer satisfaction stays above 90% while we optimise for new-customer acquisition.”", {
    x: x2 + 0.42, y: y + 1.54, w: cw - 0.84, h: 0.5, fontFace: FONT, fontSize: 10, italic: true, color: INK, margin: 0, valign: "middle" });
  s.addText("The point is to notice when a success metric is being bought at another metric's expense.", {
    x: x2 + 0.3, y: y + 2.12, w: cw - 0.6, h: 0.4, fontFace: FONT, fontSize: 10, bold: true, color: INK, margin: 0, valign: "top" });

  // ---- the insight ----
  card(s, { x: MX, y: 4.32, w: CW, h: 0.78, fill: INK, noLine: true });
  s.addText([
    { text: "A role, not a category.  ", options: { bold: true, color: LIME, fontSize: 12, fontFace: FONT } },
    { text: "The same metric is a success metric in one Spec and a floor in the next, depending on what that initiative optimises for — which is why the field is named for what the metric ", options: { color: DIM, fontSize: 11.5, fontFace: FONT } },
    { text: "does here", options: { color: WHITE, fontSize: 11.5, fontFace: FONT, italic: true, bold: true } },
    { text: ", not for a category.", options: { color: DIM, fontSize: 11.5, fontFace: FONT } },
  ], { x: MX + 0.35, y: 4.32, w: CW - 0.7, h: 0.78, margin: 0, valign: "middle" });

  // ---- ownership / altitude / habit ----
  card(s, { x: MX, y: 5.24, w: CW, h: 1.48, fill: WARM });
  const cols = [
    { t: "Who owns them", d: "The PM defines both in every L3 Spec and is accountable for them. VP Product owns the standard across the PM team; the EM is consulted on technical floors, VP Data on measurability." },
    { t: "At which altitude", d: "The Direction Board names an impact measure in the priority itself. Teams are held to outcomes. Nobody is measured on what they don't control." },
    { t: "The habit that keeps it honest", d: "After every discovery round, leadership asks: what have you learned about the behaviours we need to change to succeed? Asked constantly, it stops outcomes being written after the fact." },
  ];
  const bw = (CW - 0.7 - 0.8) / 3;
  cols.forEach((c, i) => {
    const x = MX + 0.35 + i * (bw + 0.4);
    s.addText(c.t, { x, y: 5.36, w: bw, h: 0.26, fontFace: FONT, fontSize: 11.5, bold: true, color: INK, margin: 0 });
    s.addText(c.d, { x, y: 5.63, w: bw, h: 0.7, fontFace: FONT, fontSize: 9.6, color: INK_SOFT, margin: 0, valign: "top" });
  });
  s.addShape(p.ShapeType.line, { x: MX + 0.35, y: 6.36, w: CW - 0.7, h: 0, line: { color: BORDER, width: 1 } });
  s.addText([
    { text: "Picking them:  ", options: { bold: true, color: INK, fontSize: 9.8, fontFace: FONT } },
    { text: "KPI Trees (behaviour → product metrics → company goals) and HEART — worth a team's own workshop, not wholesale adoption.", options: { color: INK_SOFT, fontSize: 9.8, fontFace: FONT } },
  ], { x: MX + 0.35, y: 6.44, w: CW - 0.7, h: 0.24, margin: 0, valign: "top" });
  foot(s);
  s.addNotes("Both fields are minimum content in the L3 Spec (next slide). The floors were briefly called 'health metrics' and renamed — 'health' already means delivery/team health in 112 places in this model, and more decisively, what is being named is a role rather than a category.");
}

// ============================================================
// 14 — THE L3 SPEC
// ============================================================
{
  const s = newSlide(WHITE);
  header(s, "04.2 · The binding handshake", "The L3 Spec — approved by the pair who live with it", { ts: 25 });

  // sequence strip
  const seq = ["Board approves", "Program Ops opens calendar slot", "Team Discovery validates", "PM authors Spec", "EM validates feasibility", "PM approves", "Development begins"];
  const sw = (CW - 0.15 * 6) / 7, sy = 1.45;
  seq.forEach((t, i) => {
    const x = MX + i * (sw + 0.15);
    const hero = i === 5;
    card(s, { x, y: sy, w: sw, h: 0.78, fill: hero ? LIME : WARM, noLine: true, r: 0.07 });
    s.addText(t, { x: x + 0.08, y: sy, w: sw - 0.16, h: 0.78, fontFace: FONT, fontSize: 9.5, bold: hero, color: INK, align: "center", valign: "middle", margin: 0 });
  });
  s.addText("In parallel, never in front: Head of Program Ops classifies the release level and flags cross-team / Cloud / Data / external exposure. Classification never withholds the right to proceed.", {
    x: MX, y: 2.32, w: CW, h: 0.35, fontFace: FONT, fontSize: 11, italic: true, color: MUTED, margin: 0 });

  const cw = (CW - 0.45) / 2, y = 2.82, ch = 3.55;
  card(s, { x: MX, y, w: cw, h: ch, fill: WARM });
  s.addText("MINIMUM CONTENT", { x: MX + 0.3, y: y + 0.22, w: cw - 0.6, h: 0.3, fontFace: FONT, fontSize: 10.5, bold: true, color: MUTED, charSpacing: 1.5, margin: 0 });
  bullets(s, [
    "Problem statement · user and business value",
    "Scope and non-scope — what it explicitly does not cover",
    "Success metrics — outcome-oriented, not output proxies",
    "Metrics that must not degrade — the floors this may not buy its success with",
    "Constraints and trade-offs · assumptions, dependencies, risks",
    "Feasibility validation outcome (EM sign-off)",
  ], { x: MX + 0.3, y: y + 0.6, w: cw - 0.6, h: ch - 0.78, fs: 11.5, gap: 7 });

  const x2 = MX + cw + 0.45;
  card(s, { x: x2, y, w: cw, h: ch, fill: INK, noLine: true });
  s.addText("WHO CATCHES A WEAK SPEC, NOW THAT NOBODY GATES IT", { x: x2 + 0.3, y: y + 0.22, w: cw - 0.6, h: 0.3, fontFace: FONT, fontSize: 10.5, bold: true, color: LIME, charSpacing: 1.2, margin: 0 });
  bullets(s, [
    "VP Product — L3 Spec quality across the PM team (line accountability).",
    "VP Engineering — feasibility and technical quality across the EM team.",
    "The Delivery Health Snapshot — work started on an unapproved Spec surfaces as a counted exception.",
  ], { x: x2 + 0.3, y: y + 0.62, w: cw - 0.6, h: 1.5, fs: 11.5, gap: 7, color: DIM });
  s.addShape(p.ShapeType.line, { x: x2 + 0.3, y: y + 2.25, w: cw - 0.6, h: 0, line: { color: LINE_DK, width: 1 } });
  s.addText("The new failure mode: mutual rubber-stamping", { x: x2 + 0.3, y: y + 2.38, w: cw - 0.6, h: 0.3, fontFace: FONT, fontSize: 12, bold: true, color: WHITE, margin: 0 });
  s.addText("With no third party, nobody can turn the checklist into stage-gate theatre — but a pair under delivery pressure can approve each other's thin Spec. Judge on substance (problem, scope, feasibility), never on form.", {
    x: x2 + 0.3, y: y + 2.7, w: cw - 0.6, h: 0.75, fontFace: FONT, fontSize: 11, color: DIM, margin: 0, valign: "top" });
  foot(s);
  s.addNotes("Neither can wave the other through: a PM approving a Spec with a blank feasibility outcome, or an EM signing feasibility on an unreadable problem statement, has broken the handshake rather than completed it.");
}

// ============================================================
// 10 — DELIVERY SIDE / TEAMS
// ============================================================
{
  const s = newSlide(WARM);
  header(s, "05 · Delivery Side", "Four delivery teams · three engines · two platform teams", { ts: 24 });
  card(s, { x: MX, y: 1.4, w: CW, h: 0.78, fill: INK, noLine: true });
  s.addText([
    { text: "CTO", options: { bold: true, color: LIME, fontSize: 14, fontFace: FONT } },
    { text: "   Leadership line: ", options: { bold: true, color: WHITE, fontSize: 11.5, fontFace: FONT } },
    { text: "VP Product · VP Engineering · VP Data · Head of Cloud · Head of Program Ops", options: { color: WHITE, fontSize: 11.5, fontFace: FONT } },
  ], { x: MX + 0.35, y: 1.4, w: CW - 0.7, h: 0.78, margin: 0, valign: "middle" });

  s.addText("STREAM-ALIGNED DELIVERY TEAMS · SHIP PRODUCT FEATURES", { x: MX, y: 2.35, w: CW, h: 0.28, fontFace: FONT, fontSize: 10.5, bold: true, color: MUTED, charSpacing: 1.8, margin: 0 });
  const engines = [
    { e: "OneCPA", f: "Publisher engine", teams: "Team Hamburg · Team Berlin" },
    { e: "OneCPC", f: "Media buying / RTB", teams: "Team Montreal" },
    { e: "MaxBounty", f: "Advertiser", teams: "Team Ottawa" },
  ];
  const cw = (CW - 0.8) / 3, y = 2.68, ch = 1.5;
  engines.forEach((en, i) => {
    const x = MX + i * (cw + 0.4);
    card(s, { x, y, w: cw, h: ch, shadow: true });
    s.addText(en.e, { x: x + 0.3, y: y + 0.2, w: cw - 0.6, h: 0.38, fontFace: FONT, fontSize: 17, bold: true, color: INK, margin: 0 });
    s.addText(en.f, { x: x + 0.3, y: y + 0.6, w: cw - 0.6, h: 0.28, fontFace: FONT, fontSize: 11.5, color: MUTED, margin: 0 });
    chip(s, x + 0.3, y + 0.98, cw - 0.6, 0.36, en.teams, WARM, INK, 11);
  });
  s.addText("OneCPA carries two teams because its scope is larger than one team can own within a manageable cognitive load.", {
    x: MX, y: y + ch + 0.06, w: CW, h: 0.28, fontFace: FONT, fontSize: 10.5, italic: true, color: MUTED, margin: 0 });

  s.addText("PLATFORM TEAMS · SERVE DELIVERY TEAMS X-AS-A-SERVICE", { x: MX, y: 4.62, w: CW, h: 0.28, fontFace: FONT, fontSize: 10.5, bold: true, color: MUTED, charSpacing: 1.8, margin: 0 });
  const plat = [{ t: "Data team", d: "Self-service data platform — APIs, agentic-driven approaches" }, { t: "Cloud team", d: "Infrastructure, deployment, FinOps" }];
  const pw = (CW - 0.4) / 2, py = 4.95, ph = 0.8;
  plat.forEach((pl, i) => {
    const x = MX + i * (pw + 0.4);
    card(s, { x, y: py, w: pw, h: ph });
    s.addText([{ text: pl.t + "   ", options: { bold: true, fontSize: 13, color: INK, fontFace: FONT } },
      { text: pl.d, options: { fontSize: 11, color: INK_SOFT, fontFace: FONT } }],
      { x: x + 0.28, y: py, w: pw - 0.56, h: ph, margin: 0, valign: "middle" });
  });

  card(s, { x: MX, y: 5.92, w: CW, h: 0.78, fill: LIME, noLine: true });
  s.addText([
    { text: "Named, not yet operational:  ", options: { bold: true, color: INK, fontSize: 12, fontFace: FONT } },
    { text: "the OneCPA Hamburg/Berlin seam still carries two-way coupling, and Berlin builds all OneCPA UI — a technology-layer split. Target: more end-to-end ownership, with the frontend framework kept X-as-a-Service.", options: { color: INK, fontSize: 11.5, fontFace: FONT } },
  ], { x: MX + 0.35, y: 5.92, w: CW - 0.7, h: 0.78, margin: 0, valign: "middle" });
  foot(s);
  s.addNotes("Team Topologies: mrge uses two of the four team types. Enabling exists as a capability through the Head of Program Ops rather than as a team; complicated-subsystem is deliberately avoided.");
}

// ============================================================
// 11 — ROLES
// ============================================================
{
  const s = newSlide(WHITE);
  header(s, "07 · Role definitions", "Nine lanes — every role owns one question", { ts: 26 });
  s.addText("The “does not own” list matters as much as the “owns” list. There is no Tech Lead role — architecture, review and feasibility are delegated within the team, and delegation moves execution, never accountability.", {
    x: MX, y: 1.35, w: CW, h: 0.4, fontFace: FONT, fontSize: 12, italic: true, color: MUTED, margin: 0 });
  const roles = [
    { r: "CTO", q: "What's next?" },
    { r: "VP Product", q: "What & why?" },
    { r: "VP Engineering", q: "How we deliver, utilise and build?" },
    { r: "VP Data", q: "Is our data trusted?" },
    { r: "Head of Cloud", q: "Where & how it runs" },
    { r: "Head of Program Ops", q: "How we operate — approves nothing" },
    { r: "Engineering Manager ×4", q: "Can we ship this safely?" },
    { r: "Product Manager ×4", q: "Should we ship this?" },
    { r: "Delegated engineer", q: "How do we build it right?" },
  ];
  const cw = (CW - 0.7) / 3, ch = 1.3, y0 = 1.86, gap = 0.16;
  roles.forEach((rl, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = MX + col * (cw + 0.35), y = y0 + row * (ch + gap);
    const hero = rl.r === "Head of Program Ops";
    card(s, { x, y, w: cw, h: ch, fill: hero ? INK : WARM, noLine: hero });
    s.addShape(p.ShapeType.ellipse, { x: x + 0.28, y: y + 0.24, w: 0.15, h: 0.15, fill: { color: LIME }, line: { type: "none" } });
    s.addText(rl.r, { x: x + 0.53, y: y + 0.15, w: cw - 0.73, h: 0.46, fontFace: FONT, fontSize: 14, bold: true, color: hero ? WHITE : INK, margin: 0, valign: "middle" });
    s.addText(rl.q, { x: x + 0.3, y: y + 0.68, w: cw - 0.6, h: 0.46, fontFace: FONT, fontSize: 11.5, italic: true, color: hero ? LIME : INK_SOFT, margin: 0, valign: "top" });
  });
  s.addText([
    { text: "The ninth lane is a delegation, not a job title", options: { bold: true, color: INK, fontSize: 10.5, fontFace: FONT } },
    { text: " — the EM may delegate hands-on architecture and feasibility to an engineer, and stays accountable regardless.", options: { color: MUTED, fontSize: 10.5, fontFace: FONT, italic: true, breakLine: true } },
    { text: "The PM lane carries a competency expectation, not just an activity", options: { bold: true, color: INK, fontSize: 10.5, fontFace: FONT } },
    { text: " — knows an outcome from an output, can define outcome-oriented goals rather than output proxies, and can talk about the hierarchy in the data they track. VP Product develops it.", options: { color: MUTED, fontSize: 10.5, fontFace: FONT, italic: true } },
  ], { x: MX, y: 6.16, w: CW, h: 0.6, margin: 0, valign: "top" });
  foot(s);
  s.addNotes("Tech Lead was dropped July 2026: nobody at mrge holds that title, and the delegation it described is covered by the EM's own accountability.");
}

// ============================================================
// 12 — PM / EM SPLIT + TRIO
// ============================================================
{
  const s = newSlide(WARM);
  header(s, "The split that fixes capacity", "PM decides the product. EM answers for the build.", { ts: 26 });
  const rows = [
    ["Problem definition", "Owns", "Consulted"],
    ["L3 Spec authorship", "Owns", "Co-validates (feasibility)"],
    ["L3 Spec approval", "Owns (A)", "Owns the feasibility part (A)"],
    ["Technical feasibility", "Consulted", "Owns (A) — execution delegable"],
    ["Epic (L4) decomposition", "Consulted", "Owns (A) — execution delegable"],
    ["Sprint planning · backlog readiness", "Informed", "Owns"],
    ["Release decision (both levels)", "Owns (A)", "Reviews technical readiness"],
    ["Date commitment (post-discovery)", "Joint — no single owner", "Joint — no single owner"],
  ];
  const y0 = 1.45, rh = 0.46;
  const c = [5.4, 3.0, CW - 5.4 - 3.0];
  const xs = [MX, MX + c[0], MX + c[0] + c[1]];
  s.addShape(p.ShapeType.rect, { x: MX, y: y0, w: CW, h: 0.42, fill: { color: INK }, line: { type: "none" } });
  ["ACTIVITY", "PRODUCT MANAGER", "ENGINEERING MANAGER"].forEach((h, i) =>
    s.addText(h, { x: xs[i] + 0.18, y: y0, w: c[i] - 0.3, h: 0.42, fontFace: FONT, fontSize: 10, bold: true, color: LIME, charSpacing: 1.3, valign: "middle", margin: 0 }));
  rows.forEach((r, ri) => {
    const y = y0 + 0.42 + ri * rh;
    s.addShape(p.ShapeType.rect, { x: MX, y, w: CW, h: rh, fill: { color: ri % 2 ? WHITE : "FAFBF6" }, line: { color: HAIR, width: 1 } });
    s.addText(r[0], { x: xs[0] + 0.18, y, w: c[0] - 0.3, h: rh, fontFace: FONT, fontSize: 11.5, bold: true, color: INK, valign: "middle", margin: 0 });
    s.addText(r[1], { x: xs[1] + 0.18, y, w: c[1] - 0.3, h: rh, fontFace: FONT, fontSize: 11.5, color: INK_SOFT, valign: "middle", margin: 0 });
    s.addText(r[2], { x: xs[2] + 0.18, y, w: c[2] - 0.3, h: rh, fontFace: FONT, fontSize: 11.5, color: INK_SOFT, valign: "middle", margin: 0 });
  });

  card(s, { x: MX, y: 5.55, w: CW, h: 1.15, fill: INK, noLine: true });
  s.addText("THE PRODUCT TRIO — SEATS FILLED BY FUNCTION, NOT BY JOB TITLE", { x: MX + 0.35, y: 5.7, w: CW - 0.7, h: 0.28, fontFace: FONT, fontSize: 10, bold: true, color: LIME, charSpacing: 1.4, margin: 0 });
  const trio = [
    { s: "Product", a: "PM", w: "PM" },
    { s: "Engineering", a: "EM", w: "An engineer from the team" },
    { s: "Design", a: "PM", w: "Freelance capacity, per initiative" },
  ];
  const tw = (CW - 0.7 - 0.8) / 3;
  trio.forEach((t, i) => {
    const x = MX + 0.35 + i * (tw + 0.4);
    s.addText([{ text: t.s + "  ", options: { bold: true, fontSize: 12.5, color: WHITE, fontFace: FONT } },
      { text: "· A: " + t.a, options: { fontSize: 11, color: LIME, fontFace: FONT, bold: true } }],
      { x, y: 6.02, w: tw, h: 0.28, margin: 0 });
    s.addText(t.w, { x, y: 6.3, w: tw, h: 0.3, fontFace: FONT, fontSize: 10.5, color: DIM, margin: 0 });
  });
  foot(s);
  s.addNotes("The design seat has no permanent occupant — the usability risk sits with the PM, accountable that it gets validated. The practical failure mode is a missing usability judgement, not a wrong one.");
}

// ============================================================
// 13 — HEAD OF PROGRAM OPS
// ============================================================
{
  const s = newSlide(INK);
  header(s, "06 · Operating Side", "Head of Program Ops — enables, observes, escalates", { dark: true, ts: 26 });
  s.addText("Not a PMO, not a release-management role, not a reporting layer — and since July 2026, not a gatekeeper. Its mandate is to make the operating model lighter over time, not heavier.", {
    x: MX, y: 1.4, w: 11.5, h: 0.5, fontFace: FONT, fontSize: 13, color: DIM, margin: 0, valign: "top" });
  const areas = [
    { n: "01", t: "Enablement, Coaching & Organisational Effectiveness", tag: "THE CORE",
      d: "Bounded engagements with teams — a named goal and an exit condition agreed at the start. Success is the team no longer needing the support. Plus agile coaching, role clarity, cadence effectiveness, HR collaboration on capability gaps.", hero: true },
    { n: "02", t: "Standards, Visibility & Escalation", tag: "",
      d: "Decision quality, priority-change control, delivery-health visibility, dependency transparency, release-level classification. Owns the Decision, Release, Incident and Change Management frameworks that others operate within." },
    { n: "03", t: "CTO Office & Special Projects", tag: "",
      d: "Time-bound work with a named sponsor, for ambiguity sitting in none of Product, Engineering, Data or Cloud. Each needs a problem statement, expected outcome, decision rights and a handover owner." },
  ];
  const cw = (CW - 0.9) / 3, y = 2.05, ch = 3.0;
  areas.forEach((a, i) => {
    const x = MX + i * (cw + 0.45);
    card(s, { x, y, w: cw, h: ch, fill: a.hero ? LIME : CARD_DK, line: a.hero ? LIME : LINE_DK, noLine: a.hero });
    s.addText("AREA " + a.n, { x: x + 0.28, y: y + 0.22, w: cw - 0.56, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: a.hero ? INK : LIME, charSpacing: 1.5, margin: 0 });
    if (a.tag) chip(s, x + cw - 1.25, y + 0.2, 0.95, 0.32, a.tag, INK, LIME, 9);
    s.addText(a.t, { x: x + 0.28, y: y + 0.62, w: cw - 0.56, h: 0.85, fontFace: FONT, fontSize: 13.5, bold: true, color: a.hero ? INK : WHITE, margin: 0, valign: "top" });
    s.addText(a.d, { x: x + 0.28, y: y + 1.5, w: cw - 0.56, h: ch - 1.65, fontFace: FONT, fontSize: 11, color: a.hero ? INK : DIM, margin: 0, valign: "top" });
  });
  card(s, { x: MX, y: 5.3, w: CW, h: 1.4, fill: CARD_DK, line: LINE_DK });
  s.addText("COACH AND OBSERVER IN ONE ROLE — NAMED, NOT SMOOTHED OVER", { x: MX + 0.35, y: 5.45, w: CW - 0.7, h: 0.3, fontFace: FONT, fontSize: 10.5, bold: true, color: LIME, charSpacing: 1.4, margin: 0 });
  s.addText("Someone who helps a team and also reports on whether it follows the model has two relationships with it at once. Two rules keep it workable: observation reports on the model — patterns and systemic friction — never adherence rates per team or per PM. And reporting is not a gate, because the consequence is visibility and escalation rather than blocking.", {
    x: MX + 0.35, y: 5.78, w: CW - 0.7, h: 0.8, fontFace: FONT, fontSize: 11.5, color: DIM, margin: 0, valign: "top" });
  s.addNotes("An enabling function is structurally incompatible with gatekeeping: one builds capability and withdraws, the other issues permission and never leaves. That's why the gates had to go.");
}

// ============================================================
// 14 — SIX MECHANISMS
// ============================================================
{
  const s = newSlide(WHITE);
  header(s, "06.1 · The mechanisms", "Six mechanisms — each produces an auditable artefact", { ts: 25 });
  const mechs = [
    { n: "1", t: "Decision Log", d: "Priority changes with a documented capacity impact; Direction Commitments that hold until formally revisited.", fix: "Commitment gap" },
    { n: "2", t: "L3 Spec Standard & Level Classification", d: "The standard Product and Engineering hold themselves to — plus classification that routes, running alongside authorship rather than in front of it.", fix: "Cross-team risk, weak specs" },
    { n: "3", t: "Integrated Release Calendar", d: "Single source of truth for all four release types. Visible to all teams, Cloud and Data.", fix: "Cloud–Engineering gap" },
    { n: "4", t: "Release Readiness Checklist", d: "Readiness review before cross-team releases. Program Ops chairs and owns the artefact — the PM decides. A not-recommended flag escalates by rule.", fix: "Uncoordinated releases" },
    { n: "5", t: "Delivery Health Snapshot", d: "An operational picture, not an executive scorecard: delivery progress · team and EM load · risk and blockers · release-safety exceptions. Plus incident and validation signals.", fix: "No objective signal" },
    { n: "6", t: "CAPEX-Controlling", d: "Capitalisable spend vs. the approved case, monthly inside the weekly report. Purpose-bound: the time data makes CapEx auditable, never evaluates individuals.", fix: "Unchecked capital" },
  ];
  const cw = (CW - 0.8) / 3, ch = 2.28, y0 = 1.5, gap = 0.24;
  mechs.forEach((m, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = MX + col * (cw + 0.4), y = y0 + row * (ch + gap);
    card(s, { x, y, w: cw, h: ch, shadow: true });
    disc(s, x + 0.26, y + 0.24, m.n, 0.48);
    s.addText(m.t, { x: x + 0.82, y: y + 0.2, w: cw - 1.08, h: 0.58, fontFace: FONT, fontSize: 12.5, bold: true, color: INK, margin: 0, valign: "middle" });
    s.addText(m.d, { x: x + 0.28, y: y + 0.85, w: cw - 0.56, h: 0.95, fontFace: FONT, fontSize: 10.5, color: INK_SOFT, margin: 0, valign: "top" });
    chip(s, x + 0.28, y + ch - 0.5, cw - 0.56, 0.34, "Fixes: " + m.fix, WARM, MUTED, 9.5);
  });
  s.addText("None of the six is a permission barrier. A mechanism earns its place by making a failure mode visible and expensive to ignore — not impossible.", {
    x: MX, y: 6.3, w: CW, h: 0.35, fontFace: FONT, fontSize: 11.5, italic: true, color: MUTED, margin: 0 });
  foot(s);
  s.addNotes("Mechanism 2 was renamed and split: the standard belongs to PM and EM; the classification to Program Ops. They run together but belong to different roles. On Mechanism 5, the two reads do different work: weekly it goes out as a message and each of us acts in our own lane; monthly we go through it together as patterns. Receiving it is not deciding.");
}

// ============================================================
// 15 — RELEASE MODEL
// ============================================================
{
  const s = newSlide(WARM);
  header(s, "06.2 · The release model", "The PM decides every release, at every level", { ts: 26 });
  s.addText("Exposing functionality to users is a business decision. What changes with scope is who must review readiness first — never who approves.", {
    x: MX, y: 1.35, w: CW, h: 0.35, fontFace: FONT, fontSize: 12.5, italic: true, color: MUTED, margin: 0 });

  // chain
  const chain = [
    { t: "Deployment", sub: "Technical act", o: "EM", d: "CI/CD pushes code. Continuous, automated. No business decision." },
    { t: "Feature Flag Gate", sub: "Live but dark", o: "PM", d: "Deliberate business decision to expose. Reversible at any time." },
    { t: "Release", sub: "Business decision", o: "PM", d: "Feature exposed to users, on the readiness reviews the level requires." },
  ];
  const cwc = (CW - 0.8) / 3, cy = 1.8, chh = 1.3;
  chain.forEach((c, i) => {
    const x = MX + i * (cwc + 0.4);
    card(s, { x, y: cy, w: cwc, h: chh, shadow: true });
    s.addText(c.t, { x: x + 0.25, y: cy + 0.14, w: cwc - 1.0, h: 0.32, fontFace: FONT, fontSize: 13.5, bold: true, color: INK, margin: 0 });
    chip(s, x + cwc - 0.92, cy + 0.16, 0.65, 0.3, c.o, LIME, INK, 10);
    s.addText(c.sub, { x: x + 0.25, y: cy + 0.46, w: cwc - 0.5, h: 0.26, fontFace: FONT, fontSize: 10.5, italic: true, color: MUTED, margin: 0 });
    s.addText(c.d, { x: x + 0.25, y: cy + 0.72, w: cwc - 0.5, h: 0.48, fontFace: FONT, fontSize: 10.5, color: INK_SOFT, margin: 0, valign: "top" });
    if (i < 2) s.addText("→", { x: x + cwc + 0.04, y: cy + 0.45, w: 0.4, h: 0.4, fontFace: FONT, fontSize: 18, bold: true, color: BORDER, align: "center", margin: 0 });
  });

  // two levels
  const ly = 3.35, lh = 2.05, lw = (CW - 0.45) / 2;
  const lv = [
    { t: "Team Release", c: GREEN, scope: "Single team · no cross-team dependencies",
      rev: "EM reviews technical readiness. Plus VP Data or Head of Cloud whenever the change touches their layer.",
      ops: "Program Ops: informed via auto calendar entry." },
    { t: "Cross-Team Release", c: CORAL, scope: "Multiple teams · Cloud or Data · external obligations",
      rev: "EM (technical) · Head of Cloud (infra rollback) · VP Data (data). VP Product consulted for the cross-engine view.",
      ops: "Program Ops: chairs the review, owns the checklist, produces the dependency map. Does not hold the decision." },
  ];
  lv.forEach((l, i) => {
    const x = MX + i * (lw + 0.45);
    card(s, { x, y: ly, w: lw, h: lh, shadow: true });
    s.addShape(p.ShapeType.ellipse, { x: x + 0.28, y: ly + 0.24, w: 0.42, h: 0.42, fill: { color: l.c }, line: { type: "none" } });
    s.addText(l.t, { x: x + 0.85, y: ly + 0.2, w: lw - 1.1, h: 0.5, fontFace: FONT, fontSize: 15.5, bold: true, color: INK, margin: 0, valign: "middle" });
    s.addText(l.scope, { x: x + 0.28, y: ly + 0.76, w: lw - 0.56, h: 0.3, fontFace: FONT, fontSize: 11, color: MUTED, margin: 0 });
    s.addText([{ text: "Reviews:  ", options: { bold: true, fontSize: 11, color: INK, fontFace: FONT } }, { text: l.rev, options: { fontSize: 11, color: INK_SOFT, fontFace: FONT } }],
      { x: x + 0.28, y: ly + 1.06, w: lw - 0.56, h: 0.5, margin: 0, valign: "top" });
    s.addText(l.ops, { x: x + 0.28, y: ly + lh - 0.55, w: lw - 0.56, h: 0.45, fontFace: FONT, fontSize: 10.5, italic: true, color: MUTED, margin: 0, valign: "top" });
  });
  s.addText("Two levels, not three — the middle “Domain Release” tier was cut in Aug 2026: it carried no accountability of its own. What it did carry moved down: a layer owner reviews whenever the change touches their layer, at either level.", {
    x: MX, y: 5.5, w: CW, h: 0.4, fontFace: FONT, fontSize: 11, italic: true, color: MUTED, margin: 0, valign: "top" });

  card(s, { x: MX, y: 5.95, w: CW, h: 0.78, fill: INK, noLine: true });
  s.addText([
    { text: "Why an escalation path rather than a gate.  ", options: { bold: true, color: LIME, fontSize: 11.5, fontFace: FONT } },
    { text: "The failure that matters was never a release nobody could stop — it was a release where someone's readiness concern went unheard. A not-recommended flag cannot be quietly overruled: it routes to VP Product and VP Engineering jointly, then the CTO.", options: { color: DIM, fontSize: 11.5, fontFace: FONT } },
  ], { x: MX + 0.35, y: 5.95, w: CW - 0.7, h: 0.78, margin: 0, valign: "middle" });
  foot(s);
  s.addNotes("Surprise Cross-Team prevention: Program Ops classifies every Spec at spec stage — not for content, but for whether it touches more than one team, Cloud or Data.");
}

// ============================================================
// 16 — CADENCE
// ============================================================
{
  const s = newSlide(WHITE);
  header(s, "06.3 · The operating cadence", "Four standing formats + one on-demand", { ts: 26 });
  s.addText("Everything else is async. Every meeting has a defined output — if it doesn't produce a decision or a concrete action, it doesn't exist.", {
    x: MX, y: 1.35, w: CW, h: 0.32, fontFace: FONT, fontSize: 12.5, italic: true, color: MUTED, margin: 0 });
  const rows = [
    ["Annual Strategy Off-site", "Annual", "VP Product", "Written strategy with explicit non-goals"],
    ["Quarterly Planning Window", "Quarterly · 2 stages", "VP Product", "Ordered priorities + per-engine roadmaps"],
    ["Monthly Tech & Product", "Monthly", "Head of Program Ops", "Risks, budget, escalations, delivery pulse"],
    ["Weekly Team Delivery Sync", "Weekly", "EM (per team)", "Blockers resolved or escalated — no blockers, no meeting"],
    ["Execution Meeting", "On demand", "Head of Program Ops", "Cross-team dependency resolved or escalated"],
  ];
  const y0 = 1.85, rh = 0.62;
  const c = [4.1, 2.3, 2.5, CW - 4.1 - 2.3 - 2.5];
  const xs = [MX, MX + c[0], MX + c[0] + c[1], MX + c[0] + c[1] + c[2]];
  s.addShape(p.ShapeType.rect, { x: MX, y: y0, w: CW, h: 0.42, fill: { color: INK }, line: { type: "none" } });
  ["FORMAT", "CADENCE", "OWNER", "OUTPUT"].forEach((h, i) =>
    s.addText(h, { x: xs[i] + 0.18, y: y0, w: c[i] - 0.3, h: 0.42, fontFace: FONT, fontSize: 10, bold: true, color: LIME, charSpacing: 1.4, valign: "middle", margin: 0 }));
  rows.forEach((r, ri) => {
    const y = y0 + 0.42 + ri * rh;
    s.addShape(p.ShapeType.rect, { x: MX, y, w: CW, h: rh, fill: { color: ri === 4 ? WARM : (ri % 2 ? "FAFBF6" : WHITE) }, line: { color: HAIR, width: 1 } });
    s.addText(r[0], { x: xs[0] + 0.18, y, w: c[0] - 0.3, h: rh, fontFace: FONT, fontSize: 12.5, bold: true, color: INK, valign: "middle", margin: 0 });
    for (let k = 1; k < 4; k++)
      s.addText(r[k], { x: xs[k] + 0.18, y, w: c[k] - 0.3, h: rh, fontFace: FONT, fontSize: 11, color: INK_SOFT, valign: "middle", margin: 0 });
  });

  card(s, { x: MX, y: 5.35, w: CW, h: 1.35, fill: LIME, noLine: true });
  s.addText("ONCE A QUARTER, THE MODEL REVIEWS ITSELF", { x: MX + 0.35, y: 5.5, w: CW - 0.7, h: 0.28, fontFace: FONT, fontSize: 10.5, bold: true, color: INK, charSpacing: 1.4, margin: 0 });
  s.addText("One agenda item on the Monthly T&P, not a new format. Which mechanism did not earn its keep this quarter? Where did people work around the model rather than through it? What changed in reality that the model hasn't caught up with? — A review must be able to remove something. A review that only adds is not a review.", {
    x: MX + 0.35, y: 5.82, w: CW - 0.7, h: 0.8, fontFace: FONT, fontSize: 11.5, color: INK, margin: 0, valign: "top" });
  foot(s);
  s.addNotes("This is the one mechanism whose purpose is to make the rest of the model smaller. Without it, an operating model only accumulates.");
}

// ============================================================
// 17 — OWNERSHIP MAP
// ============================================================
{
  const s = newSlide(WARM);
  header(s, "09 · Ownership map", "Who is Accountable — one owner per decision", { ts: 26 });
  s.addText("Approval and classification are two different judgements, and since July 2026 they sit in two different rows.", {
    x: MX, y: 1.35, w: CW, h: 0.32, fontFace: FONT, fontSize: 12.5, italic: true, color: MUTED, margin: 0 });
  const raci = [
    { a: "Annual strategy · quarterly priorities · CAPEX sign-off", who: "Direction Board" },
    { a: "Product strategy · Quarterly Planning Window · Portfolio Kanban", who: "VP Product" },
    { a: "L3 Spec authorship & approval · value, viability, usability", who: "Product Manager" },
    { a: "Release decision — both levels · outcome validation · sunsetting", who: "Product Manager" },
    { a: "Success metrics & the floors they must not be bought at", who: "Product Manager (VP Prod: standard)" },
    { a: "Feasibility validation · sprint planning & execution", who: "Engineering Manager" },
    { a: "Release-level classification & cross-team flagging", who: "Head of Program Ops" },
    { a: "Release Calendar · Readiness Checklist artefact · Delivery Health", who: "Head of Program Ops" },
    { a: "Decision · Release · Incident · Change frameworks", who: "Head of Program Ops" },
    { a: "Data / ML release governance", who: "VP Data" },
    { a: "Date commitments (post-discovery)", who: "PM + EM jointly — no single owner", note: true },
    { a: "Solution design · dates imposed by the Board", who: "Explicitly prohibited (✗)", block: true },
  ];
  const y0 = 1.82, rh = 0.375;
  raci.forEach((r, i) => {
    const y = y0 + i * rh;
    const fill = r.block ? "F7E4E4" : (r.note ? "EDECFB" : (i % 2 ? WHITE : "FAFBF6"));
    s.addShape(p.ShapeType.rect, { x: MX, y, w: CW, h: rh, fill: { color: fill }, line: { color: HAIR, width: 1 } });
    s.addText(r.a, { x: MX + 0.25, y, w: 7.3, h: rh, fontFace: FONT, fontSize: 11.5, color: INK, valign: "middle", margin: 0 });
    s.addText(r.who, { x: MX + 7.6, y, w: CW - 7.85, h: rh, fontFace: FONT, fontSize: 11.5, bold: true,
      color: r.block ? CORAL : (r.note ? LILAC : INK), valign: "middle", margin: 0 });
  });
  s.addText("The Head of Program Ops column holds no approval of anyone's work. Accountability always stays with a named human role — agents may execute, never hold the A.", {
    x: MX, y: 6.45, w: CW, h: 0.35, fontFace: FONT, fontSize: 11, italic: true, color: MUTED, margin: 0 });
  foot(s);
  s.addNotes("Cross-team releases have reviewers, not a gatekeeper. VP Product is deliberately not Accountable for the release — that would relocate the gate rather than remove it.");
}

// ============================================================
// 18 — WHAT'S STILL OPEN (honest)
// ============================================================
{
  const s = newSlide(INK);
  header(s, "Named, not hidden", "What is still open", { dark: true, ts: 28 });
  s.addText("The model records its own gaps rather than presenting a finished picture. These are the ones that need a leadership answer.", {
    x: MX, y: 1.4, w: 11.5, h: 0.4, fontFace: FONT, fontSize: 13, color: DIM, margin: 0 });
  const open = [
    { t: "Both standards sections are drafts", d: "05.2 for engineering, 04.3 for product — each written from what the model already asserts, every proposal marked for its VP.", o: "VP Eng / VP Product" },
    { t: "One quality signal, and it lags", d: "Incidents are the only signal reading directly on engineering quality. Nothing surfaces a slipping bar before it fails. Team health has neither definition nor signal.", o: "VP Engineering" },
    { t: "No success measure for Program Ops", d: "Both gates are gone, and the Delivery Health Snapshot is now ruled out as a scorecard for it. What is left is the enabling measure: an engagement succeeds when the team stops needing it.", o: "CTO" },
    { t: "Product Design / UX", d: "No permanent role; freelance per initiative. The usability risk sits with the PM. The failure mode is a missing usability judgement, not a wrong one.", o: "CTO / VP Eng" },
    { t: "PM deployment model", d: "The criterion is settled — same target group, not same engine. The application is not: if target group and engine diverge, a PM may span two per-engine planning sessions.", o: "VP Product" },
    { t: "Phase 1 overload", d: "12+ items inside ~11 weeks, on an assumed level of feature-flag maturity. Hard checkpoint end of Q3 2026.", o: "Head of Program Ops" },
  ];
  const cw = (CW - 0.8) / 3, ch = 2.1, y0 = 2.0, gap = 0.25;
  open.forEach((o, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = MX + col * (cw + 0.4), y = y0 + row * (ch + gap);
    card(s, { x, y, w: cw, h: ch, fill: CARD_DK, line: LINE_DK });
    s.addText(o.t, { x: x + 0.28, y: y + 0.22, w: cw - 0.56, h: 0.55, fontFace: FONT, fontSize: 13, bold: true, color: WHITE, margin: 0, valign: "top" });
    s.addText(o.d, { x: x + 0.28, y: y + 0.8, w: cw - 0.56, h: ch - 1.3, fontFace: FONT, fontSize: 10.5, color: DIM, margin: 0, valign: "top" });
    s.addText("OWNER · " + o.o.toUpperCase(), { x: x + 0.28, y: y + ch - 0.45, w: cw - 0.56, h: 0.3, fontFace: FONT, fontSize: 9, bold: true, color: LIME, charSpacing: 1, margin: 0 });
  });
  s.addNotes("Naming these is deliberate. A model that presents itself as finished stops getting corrected.");
}

// ============================================================
// 19 — WHAT WE NEED FROM YOU
// ============================================================
{
  const s = newSlide(WHITE);
  header(s, "What we need from you", "Three commitments make this work", { ts: 27 });
  const asks = [
    { n: "1", t: "CEO enforces the Direction Board", d: "The single most important cultural success factor, and the one the model cannot solve structurally. A bypass can't be prevented by process — only by commitment. Initiatives taking capacity without a Board priority decision get logged as a Priority Change, with the requester named." },
    { n: "2", t: "Back the de-gating for two full quarters", d: "Removing both gates trades certainty for ownership. The exception count is the instrument. If it doesn't trend down over the first two quarters of Steady State, the answer is to fix the line — VP Product on spec quality, VP Engineering on feasibility — not to reinstate the gate." },
    { n: "3", t: "Take the open owners", d: "VP Engineering on the 05.2 draft and the missing quality signal. VP Product on the 04.3 draft, and with the CTO on the value drivers the Decision Stack still lacks. CTO on how the de-gated Program Ops role is measured, and on Product Design." },
  ];
  const y = 1.55, cw = (CW - 0.9) / 3, ch = 4.35;
  asks.forEach((a, i) => {
    const x = MX + i * (cw + 0.45);
    card(s, { x, y, w: cw, h: ch, shadow: true });
    disc(s, x + 0.3, y + 0.3, a.n, 0.7);
    s.addText(a.t, { x: x + 0.3, y: y + 1.2, w: cw - 0.6, h: 0.95, fontFace: FONT, fontSize: 15.5, bold: true, color: INK, margin: 0, valign: "top" });
    s.addText(a.d, { x: x + 0.3, y: y + 2.2, w: cw - 0.6, h: ch - 2.4, fontFace: FONT, fontSize: 11.5, color: INK_SOFT, margin: 0, valign: "top" });
  });
  foot(s);
  s.addNotes("The close. Three asks: CEO enforcement, patience with the de-gating, and named owners for the three open questions.");
}

// ============================================================
// 20 — CLOSING
// ============================================================
{
  const s = newSlide(INK);
  s.addImage({ data: logoWhite, x: MX, y: 0.55, w: 1.5, h: 0.46 });
  s.addText("THE MODEL IN ONE LINE", { x: MX, y: 2.5, w: CW, h: 0.4, fontFace: FONT, fontSize: 13, bold: true, color: LIME, charSpacing: 4, margin: 0 });
  s.addText("Direction sets the what. Discovery finds what's worth building.\nDelivery builds it. Operating keeps it all visible.", {
    x: MX, y: 2.95, w: 12.1, h: 1.6, fontFace: FONT, fontSize: 27, bold: true, color: WHITE, margin: 0, valign: "top", lineSpacingMultiple: 1.1 });
  s.addText("No role holds a gate. What stands in place of permission is visibility, an escalation duty, and quality ownership in the line.", {
    x: MX, y: 4.85, w: 11.5, h: 0.5, fontFace: FONT, fontSize: 15, color: DIM, margin: 0 });
  s.addText("“Good intentions don't work. Mechanisms do.”", {
    x: MX, y: 5.6, w: CW, h: 0.45, fontFace: FONT, fontSize: 15, italic: true, color: LIME, margin: 0 });
  s.addShape(p.ShapeType.line, { x: MX, y: 6.35, w: CW, h: 0, line: { color: LINE_DK, width: 1 } });
  s.addText("Tech & Product Operating Model  ·  four-block structure  ·  August 2026", {
    x: MX, y: 6.5, w: CW, h: 0.4, fontFace: FONT, fontSize: 12, color: "9AA0AA", margin: 0, valign: "middle" });
  s.addNotes("Close. Back to the one-line summary and the principle — read precisely: mechanisms work by making failure visible and expensive to ignore, not by making non-compliance impossible.");
}

const out = process.argv[2];
if (!out) {
  console.error("Missing required output path. Usage: NODE_PATH=$(npm root -g) node build.js /absolute/path/to/output/tp-operating-model-vN-leadership.pptx");
  process.exit(1);
}
p.writeFile({ fileName: out }).then(() => console.log("WROTE", out));
