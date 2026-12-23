# Supply-Chain OS

*Startup product definition · December 2026*

A startup product definition plan built from the problem space and solution space memos · 14 December 2026 · updated 19 December 2026 with decisions from the idea ranking, and 21 December 2026 with a16z and YC signals, and 22 December 2026 with the tech infrastructure for the food beachhead

Source: [Supply-Chain OS: Startup Product Definition Plan](https://claude.ai/artifact/3BkLaTak6A6EVEj2f52H5o)

## Contents

- [01 Summary](#01-summary)
- [1b Decisions merged from the idea ranking](#1b-decisions-merged-from-the-idea-ranking)
- [1c The problem in plain words, and six entry points](#1c-the-problem-in-plain-words-and-six-entry-points)
- [1d Outside signals: what a16z and YC are asking for](#1d-outside-signals-what-a16z-and-yc-are-asking-for)
- [02 Non-negotiables carried forward](#02-non-negotiables-carried-forward)
- [03 Idea inventory: where everything lands](#03-idea-inventory-where-everything-lands)
- [04 Geography: which corridor to build in](#04-geography-which-corridor-to-build-in)
- [05 Step 1: Prove the problem (days 0 to 60)](#05-step-1-prove-the-problem-days-0-to-60)
- [06 Step 2: The answer layer, V0 (months 0 to 6)](#06-step-2-the-answer-layer-v0-months-0-to-6)
- [07 Step 3: Self-serve and the buy-side mirror, V1 (months 6 to 15)](#07-step-3-self-serve-and-the-buy-side-mirror-v1-months-6-to-15)
- [08 Step 4: Network and second pieces, V2 (months 15 to 30)](#08-step-4-network-and-second-pieces-v2-months-15-to-30)
- [09 Beyond Step 4: The full Supply-Chain OS (month 30+)](#09-beyond-step-4-the-full-supply-chain-os-month-30)
- [10 Product definition](#10-product-definition)
- [11 Solution setup](#11-solution-setup)
- [11b Tech infrastructure for the food beachhead](#11b-tech-infrastructure-for-the-food-beachhead)
- [12 Business model, go-to-market and team](#12-business-model-go-to-market-and-team)
- [13 Scope creep and cross-cutting risks](#13-scope-creep-and-cross-cutting-risks)
- [14 Open decisions and next actions](#14-open-decisions-and-next-actions)

---

## 01 Summary

Supply-Chain OS gets built in four evidence-gated steps. It starts as a supplier-side "answer layer" for one sector in one country and grows toward the full eleven-piece system the problem space describes. Nothing from the problem space is dropped. Every piece, sector, seat and driver is given the step where the record makes it cheap enough to build.

**The bet.** Mid-market companies answer the same evidence demands, again and again, for customers, auditors, lenders and insurers. A product that drafts those answers from the company's own record will get paid for, and every approved answer makes the record richer. Once the record is deep enough, the other ten pieces stand on it.

**The product form.** A service-enabled vertical SaaS with an agentic core. In Step 2 it is a tech-enabled service (people plus internal tools). From Step 3 it is multi-tenant cloud SaaS.

**The corridor.** Germany first, because the founders are there. The US is the strongest market on evidence, since suppliers already pay prequalification networks $450 to $2,500 a year each, and it is entered in Step 4. Cross-border corridors (US from China, EU from South Asia, CBAM) are sold buyer-side from Step 4. The [Geography section](#04-geography-which-corridor-to-build-in) has the scorecard and sequence.

**The money.** Bootstrapped. Setup fees and subscriptions carry Steps 1 to 3, and five paid service modules are added along the way. Outside money is optional, and only after Gate 2. See [Merged decisions](#1b-decisions-merged-from-the-idea-ranking).

| Step 1 (Days 0 to 60) | Step 2 · V0 (Months 0 to 6) | Step 3 · V1 (Months 6 to 15) | Step 4 · V2 (Months 15 to 30) | Beyond (Month 30+) |
|---|---|---|---|---|
| No code | 5 partners | Self-serve | Live sharing | Ordering |
| 15 to 20 conversations | Email intake | Portal agents | Disclosure | Matching |
| One sector | Record, drafts | Expiry alerts | Risk, quoting | Coding |
| Priced offer | People behind | Buy-side mirror | Resourcing | External risk |

| Step | Window | What gets built | Gate to next step |
|---|---|---|---|
| 1 · Prove | Days 0 to 60 | No product. Conversations, sector choice, priced concierge offer | 3 companies pay setup fee or sign an LOI and hand over real documents |
| 2 · Answer layer (V0) | Months 0 to 6 | Email intake, the record, drafted answers, approval queue, with people behind | Gate 1: most drafts approved unedited, and paid for |
| 3 · Self-serve (V1) | Months 6 to 15 | Self-serve drafting, portal agents, expiry alerts, buy-side mirror, adjacent sector | Gate 2: suppliers join with no sales call |
| 4 · Network (V2) | Months 15 to 30 | Buyers read live answers, permissioned disclosure, risk from own signal, quoting | Gate 3: a second piece switches on without a new sales process |
| Beyond · Full OS | Month 30+ | Ordering, matching, payment, coding, full risk, all 15 sectors | Earned by revenue, not dates |

**Each step is unlocked by evidence, not by a date.** Four steps plus the full system, four gates:

- **Go** (Step 1 → Step 2): 3 partners pay and send documents
- **Gate 1** (Step 2 → Step 3): drafts approved unedited, and paid
- **Gate 2** (Step 3 → Step 4): suppliers join with no sales call
- **Gate 3** (Step 4 → Beyond): 2nd piece adopted with no new sale

No step begins until the gate before it is passed, however much time is left on the clock.

---

## 1b Decisions merged from the idea ranking

This plan was compared with the bootstrapped idea ranking ([ranked startup ideas](https://claude.ai/artifact/RU6Em16k2ewTJC4cSyoTL4)), where the same concept ranks first as the Supplier OS. The two now agree, and where an older line below says otherwise, these decisions win.

| Decision | What changed | Why |
|---|---|---|
| Corridor | Germany first (EU domestic); the rest of German-speaking Europe and the UK in Step 3; the US in Step 4, through suppliers already on ISNetworld, Avetta and Veriforce | The founders are in Germany, and this plan's own rule says founder access beats market quality at the start |
| Beachhead sector | Chosen in Step 1 between food producers and machinery suppliers, about 10 conversations each; a founder with no industry contacts starts with food producers alone. Construction subcontractors are the strongest alternative (see [Problem and entry points](#1c-the-problem-in-plain-words-and-six-entry-points)) | Many customer packs per month, plus new demand from the EU Machinery Regulation (mandatory from 20 January 2027) and the Cyber Resilience Act |
| Funding | Bootstrapped: setup fees and subscriptions carry Steps 1 to 3; raise only after Gate 2, if at all | The founders want to keep ownership and be profitable from the start |
| Service modules | Five paid stages mapped onto the steps (table below) | Each is a paid service on its own, so revenue grows at every step instead of waiting for the full system |
| Collections | Out of this company; a separate business if pursued at all | Money flows stay out until after Step 4, and collections needs its own licence and debtor-facing operation |
| Buyer side | Never build a buyer-side procurement suite. Reach buyers through the buy-side mirror (Step 3) and Verify Once (Step 4), plugged into SAP Ariba or Coupa rather than replacing them | SAP's next-generation Ariba and funded rivals (Zip, Oro Labs, Levelpath) own that ground; Tradeshift raised more than $1.1B trying to build both sides at once |
| Agent-ready record | Added to Step 4: buyers' agents query the record and get signed answers with source and expiry, within limits the supplier approved; suppliers' agents act in buyers' portals within limits the buyer approved | Delegation for agents working across companies is unsolved (a16z lists it among its 2027 big ideas), and every query through the record deepens lock-in |

### Paid modules by step

| Stage | Module | Arrives in | Pieces it fills | How it is charged |
|---|---|---|---|---|
| 1a | Compliance office and customer questionnaires: NIS2, security, sustainability and prequalification packs | Step 2 (the wedge) | 2, 11, 1 | Setup fee, then a subscription by demands answered |
| 1b | Trade evidence: origin statements, CBAM emissions data for exporters, EUDR plot data, tariff codes | Step 3 | 2, 4 (partly) | Module on the subscription |
| 1c | CE marking and living technical files for machine builders | Step 3 | 1, 2 | Fixed price per product family, then a subscription |
| 1d | Public tender packs | Step 4 | 2, 11 | Fee per bid plus a success fee |
| 1e | Quotes, spare parts and service requests | Step 4 | 5 | Per transaction |
| Separate | Customs declaration filing | A separate licensed desk from day one, or after Step 4 | 4 | Per entry, plus a share of duty recovered |

**The lock-in in one line.** Suppliers pay first; buyers who read verified records pull their other suppliers in; leaving means re-verifying everything. EcoVadis built a $1B company on this pattern with one type of evidence.

---

## 1c The problem in plain words, and six entry points

Small and mid-sized companies that sell to bigger companies spend a large share of their office time proving the same facts again and again, each time in a different form. Big buyers are held responsible for what their suppliers do (an undeclared allergen, banned packaging chemicals, a subcontractor's unpaid social insurance), so they ask for certificates, clearances, product data, declarations and questionnaires. Each buyer uses its own format, many papers expire, every change must be passed on, and the knowledge usually sits with one person. Supplier OS keeps those facts in one record with source and expiry, drafts each answer in the buyer's format, and a person at the company approves it.

The full explanation for readers outside the industry, and one tab per entry point, are in a separate doc: [Supplier OS: start with food suppliers to foodservice](https://claude.ai/artifact/PhvCP6deB7sACo29dFPH3M). Every entry point keeps the record, the gates and the four things we never build.

| Entry point | Main proofs asked for | Ease without contacts | Verdict |
|---|---|---|---|
| Food producers supplying chains, caterers, wholesalers | IFS or BRC certificates, product specs, allergens, PPWR packaging data, EUDR data | High | Recommended start |
| Construction subcontractors | Tax, health-insurer, BG BAU and SOKA-BAU clearances, liability insurance; renewed monthly or yearly because general contractors are liable for unpaid contributions | Medium | Strong second; test whether BG BAU and prequalification shortcuts already remove the pain |
| Packaging makers for food | Food-contact declarations, PPWR declaration of conformity, PFAS statements | Medium, through food producers | Follows food |
| Facility services (cleaning, security) | Bid eligibility proofs, clearances, minimum-wage declarations | Medium | Option; brings tender packs (1d) forward |
| Distributor hub for restaurants | Passing producers' allergen and spec data on to restaurants | Low today | Later Verify Once network step |
| Machinery and metal fabrication | Customer questionnaires, security packs, CE technical files | Low without domain contacts | Original beachhead; adjacent sector in Step 3 otherwise |

### Food producers in detail

- **Who.** Food producers of 20 to 250 staff that supply restaurant chains, contract caterers, hotel groups and wholesalers. Not wholesalers delivering to independent restaurants: their pain is order intake, which Choco already serves.
- **The demands.** IFS or BRC certificates, product specs, allergen declarations, buyer self-assessments, PPWR packaging data and EUDR data, each with an expiry or a recipe version.
- **Price.** Setup fee of about EUR 2,000 to 5,000 and a subscription of about EUR 300 to 900 a month by demands answered (guesses to test).
- **Step 1.** Food and machinery conversations side by side, about 10 each; a founder with no industry contacts runs food alone, starting from IFS-certified producers and a free first filled spec.
- **Later.** Distributors become the Verify Once hub in Steps 3 to 4, passing producers' verified specs on to restaurants, chains and caterers.
- **Prototype.** Build a one- to two-week demo first (a spec PDF turned into filled buyer templates, each value linked to its source), then hold at least 10 conversations before writing more code.

---

## 1d Outside signals: what a16z and YC are asking for

Two December 2026 lists of what investors want built were checked against this plan: a16z's Big Ideas for 2027 (the Frontier team's 25 ideas, [reprint](https://www.chaincatcher.com/en/article/2313519)) and Y Combinator's [Requests for Startups](https://www.ycombinator.com/rfs) (11 for Winter 2027, plus a widely shared condensed list of 67 from 2025 to 2027). Neither offers a better bootstrapped business than this one. Several items back parts of this plan, and those are now built in below.

| Signal | Source | What it says | Where it lands here |
|---|---|---|---|
| Agents working across companies | a16z #5 | Outside vendors' agents need to act within limits the other company approved; identity systems stop at one organisation | The agent-ready record in Step 4 |
| The $15-an-hour expert | YC, Winter 2027 | AI lets people without formal credentials do specialist work; YC's examples include global trade advice and supply chain work | Step 2 staffing: the concierge is run by trained generalists with AI, and one specialist signs off. Keeps margins high while bootstrapped |
| AI-native services and agencies | YC list | Sell finished work done by AI and a small team, not software seats | Confirms the Step 2 form (a tech-enabled service) and pricing by demands answered |
| Plaid for government benefits | YC, Winter 2027 | A consent-based system that pulls verified records from the source, so people verify once and apply everywhere | The same mechanism as Verify Once, for citizens instead of suppliers. Use it as the pitch analogy and as a model for consent design in Step 4 |
| Own your intelligence; company-owned models | YC, Winter 2027 | Turn workflows, expertise and failures into evals and training data, and own a specialised model | Approved answers and corrections become an evaluation set from Step 2; an own model for supplier paperwork comes Beyond, with customer opt-in |
| Rigour becomes a commodity | a16z #12 | Formal verification is getting cheap, including for tax and regulatory rules | Beyond: each answer can be checked automatically against the rule it claims to meet (Machinery Regulation, CBAM, EUDR) |
| Raising the cost of agent hacking | a16z #6 | Attacks by agents are cheap, so defenders need traps, decoys and challenges built for agents | Step 4 risk: once buyers' agents query the record, it becomes a target |
| Organisational knowledge engines | YC list | AI that keeps a company's knowledge | Piece 1, institutional memory. Still not sold cold; it grows from answering |
| OS for physical industries; AI OS for companies | YC list | One operating system for a whole company or industry | The Beyond end state. Use only in the investor story after Gate 3 |
| AI-native compliance | YC list | Rebuilding financial compliance (anti-money-laundering, banking rules) around AI | No overlap with supplier evidence; a drift to avoid |

**Not a fit for this company:** agent marketplaces and payments, proactive commerce, equipment finance for robots, space, chips, data centers, robotics hardware, defense and drones, crypto, AI hedge funds, consumer apps and research labs. Each needs large funding, hardware or a consumer audience.

**What changes.** Nothing in the wedge, the order of steps or the corridor. Four additions: generalist staffing with AI in Step 2; an evaluation set built from approved answers from Step 2; agent security in the Step 4 risks; answers checkable against the rules they cite, Beyond Step 4.

---

## 02 Non-negotiables carried forward

These hold at every step. Breaking any of them means the company is no longer building the problem space's vision.

> **The test for every piece.** Each piece must do a real job someone already pays for, *and* leave behind knowledge that would otherwise be lost. A piece that only does the job is a point tool. A piece that only stores data is a database.

### The three structural failures we exist to fix

1. **Memory failure.** The knowledge lives in people (the retiring purchasing lead, the restaurant operations manager who knew which supplier substitutes).
2. **Translation failure.** Everything arrives as a document and gets retyped at each company (400 invoices a week, typed three times).
3. **Trust failure.** The same facts are re-proved endlessly (nine audits a year, twelve prequalification packs).

**The record is the asset; the work fills it.** Nobody is asked to maintain a database. Work they already do (answering, quoting, buying, checking) writes to the record as a by-product.

**Every fact carries provenance and an expiry.** Source, date asserted, who asserted it, confidence, and when it stops being true.

**One company, three seats.** The same mid-market firm buys, sells, and is asked for proof. The product must eventually serve all three seats from one record.

### What we don't build, ever

- **Not a marketplace.** We never take the order, route work, or charge for introductions.
- **Not a cross-customer price benchmark.** Intelligence stays inside the customer that generated it.
- **Not an ERP replacement.** The ERP records what happened; we hold why, what was agreed, what is proved and what was learned.
- **Not a data business.** Nothing about a company is disclosed to anyone it has not explicitly permitted.

---

## 03 Idea inventory: where everything lands

Every idea in the problem space has a home in the plan. Nothing is cut; some things are deferred until the record makes them cheap.

### The eleven pieces

| # | Piece | First appears | Fully built | Why it lands there |
|---|---|---|---|---|
| 1 | Institutional memory | Step 2 (record behind answers) | Step 4 | Cannot be sold cold as a "vitamin"; grows as a by-product of answering |
| 2 | Portable credentials: Verify Once | Step 2, inverted (supplier side) | Step 4 (buyers read live answers) | Network needs density; inverted form needs no counterparty to adopt anything |
| 3 | Documents into data (extraction) | Step 2, internal only | Step 3 onward, shared foundation | Commodity since 2024; used, not sold |
| 4 | Coding and classification | Beyond Step 4 | Beyond | Needs transaction history from ordering and paying |
| 5 | Price, quotation and RFQ loop | Step 2 (RFQs answered) | Step 4 (two-way loop) | Needs pricing history and capacity in the record first |
| 6 | Ordering and execution | Beyond Step 4 | Beyond | Needs encoded buying rules; heavy competition today |
| 7 | Money, matching and disputes | Step 3, door only (e-invoicing) | Beyond | E-invoicing makes capture a shrinking moat; matching needs orders we raised |
| 8 | Risk scoring and early warning | Step 3 (expiry alerts) | Step 4 internal; Beyond external | Internal signals are the hard half and arrive as a by-product |
| 9 | Resourcing without a marketplace | Step 4 | Beyond | Requires a network of maintained records |
| 10 | The customer side of the same amnesia | Step 3 (buy-side mirror) | Step 4 | Same engine, same record, pointed outward |
| 11 | Everyone else who asks for evidence | Step 2 (audit and insurer questions) | Step 4 (permissioned disclosure) | Extension of Verify Once; needs the permissions layer |

### The fifteen sectors

| Sector | Sharpest pain | Enters in |
|---|---|---|
| Machinery & metal fabrication | Slow multi-process quoting; one estimator holds costing logic | Step 1 candidate beachhead |
| Construction & trades | Endless subcontractor prequalification | Step 1 candidate beachhead |
| Food & beverage | Certificates and allergen specs from hundreds of suppliers | Step 1 candidate beachhead |
| Automotive tier 2 to 3 | Requalification packs; insolvency contagion | Step 3 (adjacent) |
| Energy & renewables | Contractor qualification; long-lead equipment | Step 3 |
| Chemicals & plastics | Hazard classification; safety data sheets | Step 3 / Beyond |
| Public sector & utilities | Tender compliance documentation | Step 4 |
| Pharma & medical devices | Qualification dossiers; change notifications | Step 4 |
| Apparel & textiles | Repeated factory audits | Step 4 |
| Electronics | Approved vendor knowledge; substitution | Step 4 |
| Distribution & wholesale | Price lists in forty formats; item master chaos | Beyond |
| Hospitality & restaurant groups | Weekly price movement; silent substitutions | Beyond |
| Healthcare providers | Item master sprawl; clinician preferences | Beyond |
| Logistics & freight forwarding | Re-keying; tariff classification | Beyond |
| Facilities & maintenance | Maverick spend; no record of anything | Beyond |

### The three seats

| Seat | Served from | How |
|---|---|---|
| The supplier | Step 2 | The answer layer: one record, every customer's format |
| The buyer | Step 3 | The buy-side mirror: same engine for demands a customer sends |
| Everyone who asks for proof | Step 2 partly, Step 4 fully | Questionnaires answered first; permissioned disclosure later |

### The five wedge options

| Wedge | Role in this plan |
|---|---|
| A · Buyer-side qualification & risk | Fallback if the supplier won't pay; also right if founders have buyer-side distribution |
| B · AP capture and matching | Not a wedge; e-invoicing used as a door in Step 3, matching arrives Beyond |
| C · Quoting for make-to-order | Step 4 expansion; right wedge if a founder is an ex-estimator in one trade |
| D · Memory as the product | Emerges from E; sold directly from Step 3 |
| **E · Supplier-side answer layer** | **The chosen wedge (Steps 1 to 2)** |

---

## 04 Geography: which corridor to build in

Geography is not a later expansion question. It decides who pays, which formats the product must speak, and therefore which wedge works. The plan assumed a German beachhead because the source memo did. The evidence below argues for the United States instead, and shows that in some corridors the supplier-side wedge inverts back to the buyer side.

### Why geography changes the plan

Every demand has two ends, and they can sit in different countries.

- **Where the supplier sits** decides who can pay, in what currency, under which data law, and in which language the record is written.
- **Where the buyer sits** decides which formats, portals and regulations the answer must satisfy. This is what the renderer library encodes, and it is the asset that compounds across customers.

A corridor is one pairing of the two. The product is the same engine in every corridor; what changes is the renderer library, the price the supplier will bear, and whether the money sits on the supplier's side of the table at all.

### The finding that reorders the plan

The biggest risk in the plan was whether a supplier will pay, since suppliers were described as having less budget than buyers and treating this as a cost centre. **In the United States, that question is already answered.** Contractors and suppliers pay prequalification networks directly, as a condition of being allowed to bid.

The contractor pays an annual subscription plus a one-time setup fee, per country, with the tier set by average employee count. Capterra lists ISNetworld's Contractor/Supplier plan from [$875 a year](https://coisoftware.com/isnetworld-vs-avetta), and contractor-reported figures run [$450 to $2,500 or more](https://evolutionsafetyresources.com/contractor-prequalification-documents-guide/) by company size. Avetta's subscription runs [$450 to $900 a year](https://evolutionsafetyresources.com/avetta-compliance-support-for-contractors/) depending on client connections and regions. Critically, these stack: a subcontractor whose customers variously mandate ISN, Avetta and Veriforce [maintains three paid memberships and three profiles](https://coverwarden.com/learn/isnetworld-cost). That source states the pain in one line: "None of that money buys the sub anything except permission to keep working."

Three things follow.

1. **Willingness to pay is proven, not hypothetical.** The budget line already exists in the US. Step 1's hardest question collapses into a pricing question.
2. **The concierge model is already a paid category.** ISNetworld does not publish a price list, which is why the question is usually answered by consultants who charge to manage your account. A fragmented, manual, human service is the easiest incumbent to productise against, and it sets the price anchor for Step 2.
3. **The portals are concentrated.** Three networks cover much of US industrial and construction prequalification. A renderer library aimed at three portals compounds far faster than one aimed at the long tail of individual German customer templates.

### A competitor class the plan had not named

The claim that "nobody answers that demand on the supplier's behalf" is false as a general statement, and it is most false in the US. A funded category already does this shape of work for a different vertical. [Response-side platforms](https://theprocurementmanager.com/blog/rfp-software/) for supplier teams answer RFPs, RFIs and security questionnaires from a maintained content library with AI drafting: they import the questionnaire a customer sent, draft from approved content and route it to experts. [Responsive](https://www.responsive.io/blog/best-rfp-software) (formerly RFPIO) covers intake through authoring, collaboration and approvals, priced [from about $5,000 a year for five users](https://www.arphie.ai/blog/rfp-response-management-software) and from [$10,000 for its Emerging edition](https://zapro.ai/sourcing/rfp-software/). Loopio, Conveyor, Arphie and Inventive AI sit in the same category.

This cuts both ways, and both ways matter.

- **It validates the mechanism.** Content library plus AI drafting plus human approval is a product people pay five figures a year for. The loop works.
- **It narrows the honest claim.** Our difference is not "we draft answers from a library." It is the physical-goods evidence record: certifications with expiry, insurance, safety record, audit history, traceability and capacity, rendered into buyer portals rather than just Word and Excel. These tools serve software and services vendors with dedicated proposal teams. They do not log into ISNetworld, and they do not know a certificate has lapsed.
- **It fixes the pricing shape.** They price by seats and projects. We price by demand volume, which is the right shape for a firm with one commercial administrator and forty packs a month.

### The corridor scorecard

| Corridor | The demands | Who feels it | Who holds the budget | Wedge | Verdict |
|---|---|---|---|---|---|
| US buyer ← US supplier | Prequalification on ISN, Avetta, Veriforce; COI and insurance; safety record and EMR; customer packs | The supplier, acutely and continuously | **The supplier**, already a paid line item | **E, supplier-side** | **Strongest Step 1 to 2 beachhead** |
| EU buyer ← EU supplier | ISO certificates, insurance, capability statements, customer questionnaires, e-invoicing readiness | The supplier | The supplier, but unproven and not an existing line item | E, supplier-side | Strong second, or first if the founders are European |
| US buyer ← China supplier | UFLPA deep-tier tracing, origin and tariff classification, entity screening, factory audits | The US importer legally; the Chinese supplier operationally | **The US importer**: detained containers are its loss | A, buyer-side | High stakes, wrong payer for wedge E |
| EU/UK buyer ← South Asia supplier | Duplicated social audits (SMETA, BSCI, SA8000, WRAP), EUDR geolocation, food-safety packs, origin | The supplier, severely | Split: supplier pays audit costs, buyer carries legal duty | Mixed; buyer-funded, supplier-used | Highest pain, lowest supplier ARPU |
| EU buyer ← heavy-industry exporter | CBAM installation-level verified emissions data | The EU importer, on a statutory clock | The EU importer | A, buyer-side | A wedge of its own; see the warning below |
| US buyer ← Mexico / nearshore | USMCA origin certification, supplier qualification, nearshoring onboarding packs | Both | The US buyer, mostly | A, buyer-side | Watch; follows the US domestic build |

**Chart: where the supplier can pay, sell to the supplier; where it cannot, sell to the buyer.** Each corridor placed on evidence burden and legal stakes (vertical) against what the supplier can and will pay (horizontal):

| Quadrant | Corridors |
|---|---|
| High burden, high supplier ability to pay: **sell supplier-side (wedge E)** | US ← US domestic (strongest) |
| High burden, low supplier ability to pay: sell buyer-side (wedge A) | US ← China; EU/UK ← South Asia; EU ← heavy industry |
| Lower burden, higher ability to pay | EU ← EU domestic (near the middle); US ← Mexico |
| Low burden, low ability to pay | Not a market yet |
| Low burden, high ability to pay | Pain too thin to price |

### Where the money sits flips the wedge

The pattern in that table is the whole geographic argument. **In domestic corridors the supplier pays, so wedge E works. In cross-border corridors where the supplier sits in a low-ARPU country and the buyer carries the legal liability, the money is on the buyer's side, so the same engine must be sold as wedge A with suppliers onboarded free.**

That is not a contradiction of the plan. It is the buy-side mirror from Step 3 arriving first in those corridors. The record, the answer engine, the approval queue and the renderer library are unchanged. Only the invoice moves.

The cross-border evidence demands are real and dated:

- **UFLPA.** Importers must provide [tracing documentation covering every tier of production](https://ofwlaw.com/expansion-of-the-uflpa-entity-list-implications-for-importers/) from raw material origin to the imported good, and general supplier certifications are not sufficient on their own. CBP guidance indicates that [affidavits, redacted records, untranslated documents and incomplete sub-tier information](https://www.hklaw.com/en/insights/publications/2026/07/new-compliance-tools-cbp-issues-comprehensive-forced-labor-guidance) are unlikely to satisfy it, and that for exception requests a gap for even one supplier can undermine the whole submission. The failure mode is explicitly a supplier-data problem: [even importers with extensive documentation often fail](https://www.landedfees.com/en/content/uflpa-entity-list-2026-update) because their suppliers cannot or will not provide the deep-tier trace.
- **CBAM.** The mechanism [entered its definitive phase on 1 January 2026](https://taxation-customs.ec.europa.eu/document/download/013fa763-5dce-4726-a204-69fec04d5ce2_en). The first declaration, covering 2026 imports, is [due on 30 September 2027](https://cbamguide.com/compliance/data-requirements/), and declarants rely on their third-country suppliers for installation-level emissions data. The [UK CBAM takes effect from 1 January 2027](https://www.cbamjournal.com/post/cbam-and-your-supply-chain-how-to-get-emissions-data-from-overseas-suppliers) with no transitional period.
- **EUDR.** From [30 December 2026](https://www.hqts.com/eudr-deadline-confirmed-is-your-supply-chain-ready-for-30-december-2026/), large and medium companies placing cocoa, coffee, wood, soy, cattle, rubber or palm oil on the EU market must prove the products are deforestation-free under a due diligence statement, with micro and small enterprises following on 30 June 2027. The statement is backed by the [geolocation of every plot](https://sourcesquid.co/compliance/eudr/) where the commodity was produced.
- **Duplicated audits in Asia.** One provider lists all-inclusive social audits at [$498 per auditor man-day](https://www.v-trust.com/en/our-services/supplier-evaluation/social-compliance-audit-service-in-china-india-vietnam) across major clusters in China, Vietnam and India; another quotes [$440 per man-day](https://www.platton.ai/insights/import/factory-audit/) for social compliance audits in Asia. Where a buyer demands a scheme the factory does not hold, initial BSCI or WRAP certification runs [$3,000 to $8,000](https://forthsource.io/blog/how-to-source-from-vietnam-india-and-mexico-china-alternatives). This is the problem space's nine-audits-a-year factory, priced.

### One warning sign worth naming

> CBAM shows what happens when a regulator builds the trust layer itself. Third-country operators can use templates from the European Commission, or the Operators of Third Countries Installations portal, to upload and share installation-level information directly with EU declarants. That is Verify Once, built by the state, for one data type, free.

The lesson is not that the opportunity is closing. It is that **the schema is never the moat.** Where a regulator mandates a format, the value moves to filling it correctly from a company's own records, and to everything the mandate does not cover. Build to be the thing that answers the portal, never the portal.

### Recommended geographic sequence

| Step | Corridor | Why here | Deliberately not touched |
|---|---|---|---|
| 1 to 2 | **US domestic**: one industrial or construction vertical, suppliers already on ISN, Avetta or Veriforce | Willingness to pay proven; one language; one contract law; three concentrated portals so the renderer library compounds immediately; no GDPR drag on the first build | Anything cross-border; anything needing a Chinese or Indian counterparty to act |
| 3 | **US domestic, widened** plus the buy-side mirror; UK as the first English-language expansion ahead of UK CBAM in January 2027 | Same renderers, same language, new seats inside existing accounts | The EU, until the record and portal agents are stable |
| 3 to 4 | **EU domestic** (Germany first), entered through e-invoicing partners | The original plan's door; needs EU hosting and GDPR work already built by then | Non-EU supplier onboarding |
| 4 | **Cross-border, sold buyer-side**: US ← China under UFLPA, EU ← Asia under EUDR and social audits, EU ← heavy industry under CBAM | Requires the network and permissioned disclosure from Step 4 to work at all | Charging the overseas supplier directly |
| Beyond | Mexico and nearshore; further Asia corridors | Follows demand-format overlap, not geographic adjacency | n/a |

**If the founders are European**, invert the first two rows. Founder access beats market quality at seed stage, and selling US industrial prequalification from Frankfurt with no local network is a harder problem than the one this plan is trying to solve. Make this call honestly in Step 1.

**Decision (December 2026).** The founders are in Germany, so the first two rows are inverted: Germany in Steps 1 and 2; the rest of German-speaking Europe and the UK in Step 3; the US in Step 4, starting with suppliers already paying ISNetworld, Avetta or Veriforce; cross-border corridors sold buyer-side in Step 4. Portal agents stay in Step 3, because German customer formats are scattered rather than concentrated in three networks.

### What changes per step if the US leads

- **Step 1.** Interviews run with US quality and safety managers and the consultants who manage ISN accounts today. The uniqueness question sharpens: *you already pay ISNetworld; what does that money not do for you?* The teardown targets ISN, Avetta, Veriforce, the consultant services around them, and Responsive or Loopio as the adjacent answer-library category.
- **Step 2.** The first renderers target the three portals rather than customer-specific PDFs. Portal agents, deferred to Step 3 in the plan above, move earlier in this corridor because the portal *is* the demand surface. This is the one scope line the geography choice justifiably moves.
- **Step 3.** EU entry carries a real cost not in the original plan: a second hosting region, GDPR work, and a renderer library that shares almost nothing with the US one. Budget it as a new market, not a new country.
- **Step 4.** Cross-border corridors need per-region data residency before they can be sold at all.

### Geographic risks and mitigations

| Risk | Where | Early sign | Mitigation |
|---|---|---|---|
| An incumbent network adds auto-answering | US | ISN, Avetta or Veriforce announces drafted responses | They are paid by both sides to be the gatekeeper; answering *across* all three is the position they cannot take without undermining their own network |
| An RFP-response platform moves into supply-chain evidence | US, then everywhere | Responsive or Loopio ships certificate expiry or portal filling | Depth in physical-goods evidence; expiry and provenance; portal agents they have no reason to build |
| Founders have no network in the chosen corridor | Any | Step 1 conversations come only from cold outreach and convert poorly | Choose the corridor the founders can reach; revisit at the Step 1 gate |
| Renderer library does not transfer across corridors | EU entry | Build cost per new customer stays flat after entering the EU | Price EU entry as a new market; enter through one sector with concentrated formats |
| Low supplier ARPU in Asia corridors | EU/US ← Asia | Interest without payment; requests for free tiers | Do not charge the overseas supplier. Sell buyer-side; onboard suppliers free |
| Data-export and residency law | China (PIPL), India (DPDP), EU (GDPR) | Legal review blocks a supplier onboarding | Regional hosting before the corridor opens; keep the supplier's record in its own jurisdiction and share only answers |
| Currency, contracting and collection friction | All cross-border | Long payment cycles, FX losses, unenforceable terms | Contract with the buyer in the buyer's jurisdiction; suppliers are users, not payers |
| Language and translation errors in an answer | All cross-border | Corrections cluster on translated fields | Native-language record with reviewed translation; a human approves anything with commercial weight |
| Regulatory timing slips again | EU | Another EUDR or CSDDD postponement | Never price a round on one regulation; the duplicated-demand pain exists without any of them |

### What does not change

The record, the correction loop, the approval queue, provenance and expiry, and the four things we never build hold in every corridor. So does the discipline: one corridor, one sector, evidence before the next commitment. Geography changes the order of the work and the name on the invoice. It does not change the thesis.

---

## 05 Step 1: Prove the problem (days 0 to 60)

Step 1 ends with three companies paying, or committing in writing, to have their real evidence demands answered, and no product code written.

**Goal.** Confirm three claims that can only be checked in conversation: the pain is real and frequent, the inversion is different from the profile platforms people already use, and a supplier will pay for it.

### In scope

1. Compress the problem to two sentences a stranger nods at. Working version: *"Mid-market suppliers lose time, and sometimes bids, because every customer, auditor and lender asks for the same evidence in a different format. Nobody answers that demand on the supplier's behalf."*
2. Pick the corridor first (see Geography above), then one beachhead sector inside it. In the US: industrial and energy contracting on ISNetworld, or commercial construction on Avetta. In the EU: German Mittelstand fabricators; food and beverage co-packers; electrical and mechanical subcontractors.
3. Write the hypothesis with real numbers, even as guesses.
4. Hold 15 to 20 open conversations with the people who do the work, not the executives.
5. Ask the three uniqueness questions every time: What do you use today? Would that tool draft this pack without you typing it? If a buyer never opens your profile, does the tool still file the pack on time?
6. Make the concierge offer: "Send me your last ten packs and I'll show you."
7. Price it before it exists. Ask for the setup fee (€5,000 to 15,000) or a signed letter of intent.
8. Tear down the alternatives a supplier actually faces. In the US: ISNetworld, Avetta, Veriforce, the consultants who manage those accounts, and Responsive or Loopio as the adjacent answer-library category. In the EU: Graphite Connect, SupplyPassport, Risk Ledger, IntegrityNext and similar.
9. Run the founder-fit check to confirm wedge E fits the team.
10. Prepare for confidential documents: a legal entity, GDPR data-processing agreement, secure shared folder.

### Deferred, not dropped

All eleven pieces. This step produces evidence, not software.

### Deliverables

- A two-sentence problem statement and a one-sentence hypothesis with numbers
- An interview log scored against the strong-versus-weak table
- The corridor and sector decision, with the reason
- A competitor teardown from the supplier's side
- A priced concierge offer and at least three signed design partners
- A one-page go, narrow or restart memo

### Stop line

No product code beyond throwaway scripts. No brand work. No pitch deck built on CSDDD. If you catch yourself designing the record schema in week three, stop: the schema comes from the documents partners hand over.

### Risks and mitigations

| Risk | Early sign | Mitigation |
|---|---|---|
| Leading questions produce false positives | Every interview "loves it" | Ask about the last pack handled, not the idea. Score only unprompted stories with a number attached |
| Warm-intro bias | Only your own network says yes | Require at least half the conversations from cold outreach, associations or trade fairs |
| Buyers already satisfied with a profile platform | "Our profile already covers that" | Treat as a kill signal. If it recurs, test another sector before abandoning the thesis |
| Supplier won't pay; it's a cost centre | Interest but only for a free pilot | Test the revenue-defence framing explicitly. Fallback is wedge A |
| Wrong beachhead sector | Pain is real but rare (under ~4 demands a month) | Switch to the next candidate; volume of demands matters more than market size |
| Step 1 drags past 60 days | Conversations but no decision | Fix the decision date now; three outcomes only: go, narrow, restart |

### Exit gate

At least three companies in one sector pay the setup fee or sign an LOI and hand over real documents. At least half of all interviewees name the gap against profile platforms without being prompted.

---

## 06 Step 2: The answer layer, V0 (months 0 to 6)

Step 2 ends when design partners approve most drafted answers without editing and pay for them. One sector, one country, five design partners, one inbox, with people doing the work the software cannot yet do.

**Goal.** Prove that a record built from a company's own documents can draft answers good enough to approve, and that the record gets richer with every correction.

**The user** is the person who spends a third of their week on prequalification: quality manager, commercial administrator, inside-sales lead. **The economic buyer** is the owner or managing director, sold on revenue defence.

### In scope

1. Email-first intake. Partners forward demands, or we connect to a shared mailbox.
2. The record, version 0: six layers (Self, Counterparties, Commitments, Events, Rationale, Answers) with provenance and expiry on every fact.
3. The answer engine: retrieve facts, draft the response, render into the customer's format, flag what it's unsure of.
4. The approval queue: human approves or corrects; every correction becomes a durable fact.
5. The 90-day onboarding: Week 1 harvest; Week 2 interview; Weeks 3 to 4 concierge; Weeks 5 to 12 hand-over.
6. Instrumentation from day one: edit rate, time to approved answer, concierge hours per customer, demands handled per month.
7. Staff the concierge with trained generalists working with AI, with one domain specialist who signs off anything with legal or commercial weight, rather than consultants (YC's "$15-an-hour expert" model). This is what keeps Step 2 profitable.
8. Keep every approved answer and every correction as an evaluation set from the first partner, so model changes are tested against real demands and an own model becomes possible later.

### Deferred, not dropped

| Deferred item | Lands in |
|---|---|
| Portal browser agents | Step 3 |
| Self-serve onboarding | Step 3 |
| Buyer-side features and the buy-side mirror | Step 3 |
| Expiry and obligation alerts | Step 3 |
| ERP integration | When a renewal depends on it |
| Risk scoring, quoting loop, ordering, matching, classification | Step 4 and Beyond |
| A network between companies | Step 4 |

### Deliverables

- Five live design partners in one sector
- A working answer loop: intake, record, draft, approval, write-back
- The first renderers for the formats seen most often
- A measured edit rate and concierge-hours ratio per partner
- The first case story told as revenue, such as "packs returned in one day instead of nine"

### Stop line

Every item in the deferred table will feel urgent around month three. Say no unless a design partner's renewal depends on it. No second sector before Gate 1. No more than five partners. Concierge hours per partner are capped from day one.

### Risks and mitigations

| Risk | Early sign | Mitigation |
|---|---|---|
| Drafts never become good enough to approve unedited | Edit rate still high after month 4 with full document access | Narrow to fewer demand types; build renderers for the top three formats first |
| Concierge never shrinks (services trap) | Hours per customer flat or rising after month 3 | Hard cap on hours; track hours-to-revenue ratio weekly |
| A wrong answer harms a partner commercially | A draft asserts a lapsed certificate or an unmade commitment | Anything with legal or commercial weight always stops for approval; expiry checks before every send |
| Data security incident | Any leak destroys trust in month one | Tenant isolation, EU hosting, least-privilege access, no model training on customer data |
| A funded trust platform adds auto-answering | Competitor announcement | Go deeper in one sector; the record depth and renderer library are the moat |

### Exit gate (Gate 1)

Most drafts (aim for 70%+) approved without edits by month 6; at least three of five partners paying a subscription after setup; concierge hours per partner falling month on month.

---

## 07 Step 3: Self-serve and the buy-side mirror, V1 (months 6 to 15)

Step 3 ends when suppliers start joining because a customer or another supplier sent them, with no sales call. It turns the concierge into a product and points the same engine at the demands a company *sends*.

**Goal.** Make the answer layer work without our people in the loop, and open the second seat (the buyer) inside accounts that already trust us.

### In scope

1. Self-serve drafting and onboarding. Automated harvest; guided prompts; approval queue as the main screen.
2. Portal agents: a browser agent that logs into customer portals and fills forms there.
3. Expiry and obligation alerts for certificates, insurance, licences and change-notification duties.
4. The buy-side mirror: the same engine for the questionnaires and evidence requests a customer sends to its own suppliers.
5. Ask the record: plain-language queries. First direct use of institutional memory (piece 1).
6. Capture internal risk signals quietly: promised vs achieved dates, incidents, responsiveness.
7. One adjacent sector sharing demand types with the beachhead.
8. E-invoicing as a door, not a product: partner with implementers; offer an evidence-readiness check.
9. Security credentials: ISO 27001 started; TISAX if automotive is the adjacent sector.
10. Trade evidence module (stage 1b): origin statements, CBAM emissions data for exporters, EUDR plot data and tariff codes held in the record and filled into each customer's format.
11. CE technical file module (stage 1c): Machinery Regulation risk assessments, technical files and instructions for machine builders, kept current with each design and firmware change.

### Deferred, not dropped

| Deferred item | Lands in |
|---|---|
| Buyers reading live supplier answers (full Verify Once) | Step 4 |
| Permissioned disclosure to lenders, insurers, acquirers (piece 11) | Step 4 |
| Risk scoring and change alerts (piece 8) | Step 4 |
| The two-way quoting loop (piece 5) | Step 4 |
| Ordering, matching, coding (pieces 6, 7, 4) | Beyond |

### Deliverables

- A self-serve product that a new customer onboards with capped help
- Portal agents for the most common customer portals in the beachhead
- The buy-side mirror live in at least some existing accounts
- Expiry and obligation alerts
- Volume-based pricing tiers published
- Cash-flow positive on setup fees and subscriptions, with no round needed

### Stop line

No risk dashboard, even when customers ask. No AP or invoice product. No third sector. No ERP integration unless a renewal depends on it. The buy-side mirror must never require suppliers to fill in a profile.

### Risks and mitigations

| Risk | Early sign | Mitigation |
|---|---|---|
| Quality drops when concierge is removed | Edit rate rises for self-serve customers | Keep a human review lane for new accounts' first 30 days |
| Portal agents are brittle or break portal terms | Frequent breakage when portals change | Store credentials in a vault the customer controls; act only as the customer's authorised user |
| The buy-side mirror turns into "one more portal" | Suppliers complain about another login | Accept answers in any format, by email; suppliers never need an account to respond |
| Alert fatigue | Alerts ignored or muted | Alert only on changes with a named consequence; let users set thresholds |
| A competitor repositions to answering | Feature announcement | Depth in one sector; renderer library; record depth as switching cost |

### Exit gate (Gate 2)

Suppliers signing up unprompted because a customer or peer sent them, with a steady monthly count. Net revenue retention above 100%. If no supplier arrives unprompted by month 18, stay single-player and price for it.

---

## 08 Step 4: Network and second pieces, V2 (months 15 to 30)

Step 4 ends when customers switch on a second or third piece without a new sales process. Only now does the original Verify Once vision get built, because the network finally exists to support it.

**Goal.** Turn single-player value into network value, and prove that the record makes each new piece cheaper to adopt than the last.

### In scope

1. Full Verify Once (piece 2): a supplier grants permission for a customer to read its live answers and credentials.
2. Permissioned disclosure (piece 11): the same permissions extended to lenders, insurers, certification bodies and acquirers.
3. Risk from our own signal (piece 8, internal half): supplier-level scoring from promised-vs-achieved dates, incidents, price drift, disputes, certificate expiry. Output is a change, not a score.
4. The two-way quoting loop (piece 5): read incoming RFQs, draft quotes from won/lost history, chase sub-suppliers.
5. Early resourcing (piece 9): candidates already on the network arrive evidenced; qualification takes days.
6. Memory as a product (piece 1, full): the key-person and succession offer.
7. Sector expansion along shared demand types: public-sector tender packs, pharma, apparel, electronics.
8. Watch the CSDDD "standardised set": map the record to it when Commission guidelines arrive (due July 2027).
9. Public tender packs (stage 1d) and the quoting module (stage 1e) as paid modules on the same record.
10. The agent-ready record: buyers' agents query verified, signed answers within limits the supplier set; suppliers' agents act in buyers' portals within limits the buyer set; every query is logged.
11. US entry, starting with suppliers already paying ISNetworld, Avetta or Veriforce.

### Deferred, not dropped

| Deferred item | Lands in |
|---|---|
| External risk signals (financial distress, sanctions, hazard at site) | Beyond |
| Component-level risk and concentration mapping | Beyond |
| Ordering and execution (piece 6) | Beyond |
| Money, matching and disputes (piece 7) | Beyond |
| Coding and classification (piece 4) | Beyond |

### Deliverables

- Permissioned sharing of live records between companies
- Supplier risk alerts built on internal signals
- A quoting module for the beachhead sector
- Resourcing from evidenced records
- Two to four more sectors live
- An optional growth round, only if Gate 2 and Gate 3 evidence makes it cheap

### Stop line

No buying external risk data feeds until internal-signal alerts are proven to change decisions. No ranking or promoting suppliers to buyers. No fees for introductions. No ordering or AP.

### Risks and mitigations

| Risk | Early sign | Mitigation |
|---|---|---|
| Network density never arrives | Permissions granted but rarely read | Stay single-player and price for it; network features stay free add-ons |
| Pull toward marketplace revenue | Requests for supplier discovery and lead fees | Write the "what we don't build" list into terms of service and board materials |
| Disclosure misused or leaked | A permitted party re-shares data | Time-limited, revocable, logged access; watermarking; contractual limits on onward use |
| Competition-law exposure from information exchange | Competitors see each other's commercial data | No price data shared, ever; per-customer isolation; legal review of each sharing feature |
| Agents attack or game the record | Unusual query patterns from buyers' agents; requests outside the permitted scope | Signed answers, narrow and revocable permissions per buyer, rate limits, decoy records that flag misuse, a full query log |
| Risk alerts lose credibility | False alarms; users stop reading | Alerts only on change with cause and history; track action taken per alert |

### Exit gate (Gate 3)

A meaningful share of customers running two or more pieces, each added without a new sales cycle; customers querying the record unprompted; at least one customer saying it survived a key departure because of the record. Churn near zero.

---

## 09 Beyond Step 4: The full Supply-Chain OS (month 30+)

The remaining pieces are built in the order the record makes them cheap, each funded by revenue from the ones before. This is the problem space's end state.

| Piece / capability | What gets built | Why it waits | Main risk | Mitigation |
|---|---|---|---|---|
| 6 · Ordering and execution | Request-to-order inside the company's encoded rules; supplier matched, order drafted, exceptions escalated | Needs rules and preferred suppliers in the record | Crowded field (Magentic, Pivot, Didero, Freehand) | Sell only to existing accounts where encoded rules give an edge |
| 7 · Money, matching and disputes | Matching invoices to orders the system raised, with the agreement and its reasoning attached | Matching is only better than AP tools when we raised the order | E-invoicing turns capture into a feature | Build on structured e-invoices; compete on dispute resolution |
| 4 · Coding and classification | Accounting, item, commodity, tax, tariff and hazard codes proposed from history with rationale | Needs transaction history to ground each code | A wrong tariff code costs real duty and penalties | Propose, never post; keep the rationale; specialist review for customs |
| 8 · Risk, external half | Financial distress, ownership and sanctions, legal action, tariff change, logistics disruption, hazard at specific sites | Internal alerts must prove they change decisions first | Expensive data licences; heavy competition | License selectively; combine with internal signal the competitors can't get |
| 8 · Component-level risk | Which parts are single-sourced; which suppliers share a jurisdiction, flood plain or sub-tier | Needs bills of materials and sub-tier data from the network | Data is incomplete at first | Show coverage honestly; grow it through the network |
| Own model | A small model for supplier paperwork, trained on approved answers and corrections from customers who opt in | Needs enough approved answers to beat general models on cost and accuracy | Using customer data without consent | Opt-in only; facts never cross customers; the model learns formats and phrasing, not any customer's data |
| Checkable answers | Each answer checked automatically against the rule it cites (Machinery Regulation, CBAM, EUDR), with the check attached | Formal checking of rules is only now getting cheap | Rules are ambiguous or change | Check only the parts that are precise; a specialist still signs off |
| 9 · Resourcing, full | Reshoring and dual-sourcing programmes run on evidenced candidates | Needs network density across sectors | Drift into marketplace behaviour | Never take the order, route work or charge for introductions |

**Stop line, permanent.** The four "what we don't build" rules still apply: no marketplace, no cross-customer price benchmark, no ERP replacement, no data business.

---

## 10 Product definition

Supply-Chain OS answers every evidence demand a company receives, in the format it arrives, from a record of the company's own facts, commitments and history, and remembers every answer it gives.

**Working one-liner for the wedge.** "Send us anything your customers ask for. We answer it today, in their format, from what we already know about you."

### Ideal customer

Mid-market firms of roughly 50 to 500 people in traditional industries with physical goods, many counterparties and heavy documentation. Usually owner-managed, so a decision takes one conversation. The beachhead is one corridor and one sector inside it, picked in Step 1; the evidence favours US domestic (see Geography). The qualifying signal is volume: a company fielding many demands a month gets more value than one fielding a few.

### Who uses it and who pays

| Person | Role | What they want | Step |
|---|---|---|---|
| Quality manager, commercial administrator, inside-sales lead | Daily user | Packs done in hours, not days; no more copying from last year's answer | Step 2 |
| Owner or managing director | Economic buyer | More bids pursued, fewer lost on paperwork; knowledge that stays when people leave | Step 2 |
| Procurement lead at the same firm | Second user | Collect and track supplier evidence without chasing | Step 3 |
| The firm's own suppliers | Invited, free | Answer a request without another login | Step 3 |
| Lenders, insurers, auditors, acquirers | Permitted readers | Current, sourced evidence straight from the owner | Step 4 |
| Estimators, buyers, finance and AP | Later users | Quotes, orders and matching from the same record | Step 4 and Beyond |

### Jobs to be done

1. When a prequalification pack, questionnaire or audit request arrives, help me return a complete, correct answer the same day.
2. When a certificate, insurance or licence is about to lapse, tell me before a customer does.
3. When our specification changes, tell me which customers I must notify.
4. When I need evidence from my suppliers, collect it without me chasing.
5. When someone asks what we promised, to whom and when, show me the answer we gave and its source.
6. When a key person leaves, keep what they knew.

### Value proposition by buying motive

| Motive | The pitch | Proof point to collect |
|---|---|---|
| Operational, reframed as revenue | "You are not losing bids on price. You are losing them because the pack took nine days." | Days per pack before and after; bids pursued per month |
| Risk and compliance | "Never send a lapsed certificate or a promise you can't keep." | Lapses caught before a customer noticed |
| Existential | "When your quality manager retires, the record stays." | A departure survived |

### Positioning against alternatives

| Alternative | What it does | Where we differ |
|---|---|---|
| Spreadsheet, shared drive, one person's memory | Today's default | We draft the answer and keep every fact with its source and expiry |
| Supplier-profile platforms (Graphite Connect, SupplyPassport, Risk Ledger, IntegrityNext) | Ask the supplier to keep one more profile that buyers may read | We answer the demand itself, in the buyer's own format, whether or not the buyer adopts anything |
| Buyer-side risk tools (Interos, Prewave, Everstream, Exiger, Resilinc) | Score suppliers from outside data, sold to buyers | We hold internal signal from daily work; we start on the supplier side |
| Procurement agents (Magentic, Pivot, Didero, Freehand) | Automate buying steps | We start with the evidence and memory layer they lack |
| Generic AI assistants | Answer from whatever is pasted in | We keep a governed record with provenance, expiry and approval |
| Buyer-side procurement suites (SAP Ariba, Coupa, Zip, Oro Labs, Levelpath) | Help buyers send and review supplier requests | We do the work on the supplier's side and plug into these suites; we never build one |

In the US corridor, two more alternatives matter. **Prequalification networks** (ISNetworld, Avetta, Veriforce) are paid by the supplier to be verified, and the money buys nothing beyond permission to bid; we answer across all three. **RFP-response tools** (Responsive, Loopio, Conveyor) draft from a content library for software vendors; we hold physical-goods evidence with expiry and fill buyer portals.

### Product principles

- **Every answer is sourced.** Each asserted fact links to the document or person it came from.
- **A human approves anything with weight.** Legal or commercial commitments never auto-send.
- **Corrections are data.** The approval screen is the main way the record grows.
- **Meet the world as it is.** Email, PDF, Excel and portals in; the same formats out. Nobody on the other side must adopt anything.
- **The customer owns the record.** Exportable at any time; shared only by explicit, revocable permission.
- **Own history only.** No intelligence crosses between customers.

---

## 11 Solution setup

This is a cloud-hosted, multi-tenant B2B SaaS with an agentic core and a human approval layer. It starts life as a tech-enabled service and gains a network layer later. It is not desktop software, not a mobile app, not an on-premise install, and not a marketplace.

### What kind of product, step by step

| Step | Form | What the customer touches | What runs behind it |
|---|---|---|---|
| 1 | No software | Email, a shared folder, a call | Spreadsheets; hand-drafted answers |
| 2 | Tech-enabled service | Forwarding email; a thin web app to approve answers | Internal tools for harvest, drafting and rendering; our team in the loop |
| 3 | Multi-tenant SaaS | Web app (approval queue, record, alerts, ask-the-record); optional email add-in | Answer engine, renderers, portal agents running in our cloud |
| 4 | SaaS plus network | Same app, plus sharing and permissions between companies | Cross-tenant permission layer; APIs for buyers, lenders and insurers |
| Beyond | SaaS plus enterprise deployment | Same app, optionally on the customer's own cloud and identity provider | Connectors to ERP, e-invoicing networks and data platforms |

### Why this shape

- **Web app, not desktop or mobile.** The work happens at a desk, inside email and documents. Mobile adds nothing in Steps 2 to 4.
- **Email-first, not API-first.** Demands arrive in shared mailboxes, so the mailbox is the integration. Nobody on the other side has to change.
- **Multi-tenant SaaS, not on-premise.** Fast to ship and update; one renderer library shared across customers. A single-tenant or customer-cloud option comes later for those who need it.
- **Agentic core with a human gate.** Agents read, draft, render and fill portals. People approve anything with legal or commercial weight.
- **Not a marketplace.** No transaction flow runs through us, by design.

### High-level building blocks

| Layer | What it does | Arrives in |
|---|---|---|
| Channels | Email, uploads, customer portals; later e-invoicing networks (Peppol) and ERP | Email Step 2; portals Step 3; the rest later |
| Understanding | Reads documents, identifies the demand type and splits it into questions | Step 2 |
| The record | Facts with provenance and expiry across six layers; source documents; every answer given | Step 2 |
| Engines | Answer engine and renderers first; then alerts, risk, quoting, ordering, matching, coding | Answer Step 2; alerts Step 3; risk and quoting Step 4; the rest later |
| Human layer | Approval and correction queue; ask-the-record | Step 2 (approval); Step 3 (asking) |
| Sharing layer | Permissions, disclosure, access logs, the network | Step 4 |
| Platform services | Tenancy, sign-in and SSO, audit log, encryption, model gateway, monitoring | Basic Step 2; hardened Step 3 |

**Diagram: every layer reads from and writes back to one record.**

```
Customers · auditors · insurers · lenders · suppliers
        ▲ │  demands in, answers out
        │ ▼
Channels: Email (Step 2) · Portals (Step 3) · Uploads · E-invoicing and ERP (later)
        │
        ▼
Understanding: read the demand, split it into questions
        │
        ▼
Engines: answer engine and renderers (Step 2); alerts (Step 3);
         risk, quoting (Step 4); ordering, matching, coding (later)
        │  ──►  Human layer: approve and correct (Step 2); ask the record (Step 3)
        │                     │ approved answers go back out through Channels
        ▼ retrieve facts      ▼ corrections become facts
The record: self · counterparties · commitments · events · rationale · answers,
            each fact with source and expiry
        ▲
        └── Sharing (Step 4): permissions, disclosure; permitted reads by outside parties

Platform: regional hosting · tenant isolation · single sign-on · audit log · model gateway
```

7 layers around one record. Demands come in and answers go out through the same channels. Every approved answer and every correction writes back to the record, which is what makes each later engine cheaper to build.

### Build or buy

| Build (this is the company) | Buy or use off the shelf |
|---|---|
| The record schema, provenance and expiry model | Language models, through a gateway so providers can be swapped |
| The correction loop and approval interface | Document parsing and OCR |
| The renderer library (forms, templates, portals) | Cloud hosting, storage, identity |
| The permission and disclosure model | Email connectors |
| Evaluation sets built from approved answers | External risk data, when it is time |

### Data, security and AI posture

- **Hosted in the beachhead's region**: a US region first if the US corridor leads, an EU region (Germany by default) for EU customers. A second region is a new-market cost, not a switch.
- **Data-processing agreements** from the first design partner, GDPR-grade for any EU customer.
- **Tenant isolation, encryption at rest and in transit**, least-privilege access, full audit log.
- **No training on customer data** without explicit opt-in. Customer facts never cross tenants.
- **Grounded generation only.** Every drafted claim is retrieved from the record and cited; confidence thresholds decide what stops for review.
- **Certification path.** SOC 2 first if the US corridor leads; ISO 27001 in Step 3 for EU customers; TISAX if automotive is entered.
- **The customer owns the record** and can export it at any time.
- **Isolation tested, not assumed.** Row-level security in PostgreSQL keeps each customer's facts apart, and a test in every build checks that one tenant's query never returns another's.
- **Backups** daily, kept 30 days, with one restore test a month.
- **Retention.** Source documents are kept for the life of the contract plus an agreed period, then deleted on request.
- **Team access through the tool.** From Step 2, concierge staff work inside the approval app rather than in shared folders; in Step 1, one encrypted folder per partner.

### Integrations, in order

1. Shared mailboxes (Microsoft 365, Google Workspace): Step 2
2. Common customer and prequalification portals in the beachhead: Step 3
3. Document stores where past responses live (file servers, SharePoint): Step 3
4. E-invoicing networks: Beyond, built on structured invoices
5. ERP: only when a customer's renewal depends on it

The concrete build for the food-first option, with the stack, the data model and the safety rules, is in [11b Tech infrastructure](#11b-tech-infrastructure-for-the-food-beachhead).

---

## 11b Tech infrastructure for the food beachhead

Build one small, EU-hosted system around a single evidence record: documents come in, facts with a source and an expiry come out, and every answer to a buyer is drafted from those facts and approved by a person. Everything else (renderers, portal agents, the buy-side mirror, Verify Once) plugs into that record later. Machinery is added by swapping the vocabulary and renderers, not the core.

### Design rules

- **One record, many outputs.** Facts are stored once; buyer formats are only renderers on top.
- **Every value has a source.** A fact links to the document, page and recipe version it came from, plus a valid-until date.
- **Allergens and specs never leave without a human.** The approval queue is a hard gate, not a setting.
- **Corrections are data.** Every edit a reviewer makes is stored and reused for the next answer.
- **Boring infrastructure.** One database, one back end, one queue, one EU region. A two-person team must be able to run it.
- **Measure hours.** Team time per customer is logged from day one, because the hours cap decides whether the business works.

### Architecture

**Diagram: every answer is drafted from one evidence record and approved by a person.**

```
Demand path (left)                                   Evidence path (right)

Buyer demands                                        Customer documents
(questionnaires, spec templates, certificate         (specs, certificates, recipes, past answers;
 requests by email; portals later)                    own suppliers' data later, buy-side)
        │                                                    │
        ▼                                                    ▼
Parse demand                                         Extract facts
(each question kept with its cell or field           (OCR, file parsing and model extraction;
 position, so answers go back in place)               every value cited to its page)
        │                                                    │
        ▼                                                    ▼
Answer engine  ◄──────── current facts ─────────     EVIDENCE RECORD
(map questions to attributes, fill from                (facts with source, recipe version, expiry;
 current facts, run safety checks)                      documents, disclosures, corrections, audit)
        │                                                    ▲         │
        ▼                                                    │         ▼
Review queue  ────────── corrections ───────────────────────┘     Watchers
(QA lead approves or edits each draft;                         (expiry alerts before papers lapse;
 allergens and specs always stop here)   ◄──── notices ────     change impact lists buyers to notify)
        │
        ▼
Render and send  - - - - shared later - - - ->       Verify Once (Step 4)
(answers written into the buyer's own file;          (buyers read approved answers directly,
 email now, portal agents in Step 3)                  with the supplier's permission)
```

Two paths meeting at the evidence record. The review queue is the only way out, and every edit made there flows back into the record as a correction. Dashed parts are later steps.

### The evidence record

The record is a set of versioned facts, each tied to a subject, a source and a validity window. It is the asset the company is built on, so it gets the most design care.

| Entity | Holds | Key fields |
|---|---|---|
| Organization | A customer (the producer) and its sites | Name, sites, plan tier, hours cap |
| Product | One article the producer sells | Article number, name, current recipe version |
| Recipe version | A frozen snapshot of ingredients and process | Version, valid from, ingredients, raw-material suppliers |
| Document | Any source file received | File hash, type, sender, received date, storage path |
| Fact | One provable statement | Subject (org, site, product, recipe version), attribute, value, unit, source document, page and region, valid from, valid until, confidence, status |
| Certificate | A fact family with an expiry | Scheme (IFS, BRCGS, FSSC, organic, QS, halal, kosher), scope, issuer, expiry |
| Buyer | A customer of the producer | Name, contacts, templates used, portal used |
| Demand | One request from a buyer | Channel, template, due date, status, hours spent |
| Question | One field or question inside a demand | Buyer wording, mapped attribute, answer |
| Answer | A drafted value for one question | Linked facts, draft text, status, reviewer, approved at |
| Correction | A reviewer's change to a draft | Before, after, reason, reviewer |
| Disclosure | Which facts went to which buyer, and when | Buyer, fact versions sent, demand |
| Audit event | Append-only log of every action | Actor, action, object, time |

- **Attributes come from a controlled vocabulary.** A sector pack (food first) defines attributes such as `allergen.celery.contains`, `shelf_life.days` or `packaging.pfas_declared`. Machinery later adds its own pack; the engine does not change.
- **The Disclosure table powers change impact.** When a recipe version changes, one query lists every buyer that holds the old value. That is job 3 ("which customers must I notify?") as one database query.

### Answer engine and approval

The engine maps each buyer question to an attribute, fills it from current facts, and stops anything risky for a person. It never invents a value that has no source.

1. **Parse the demand.** Read the buyer's Excel, PDF or Word template into a list of questions, keeping each cell or field position so the answer can be written back in place.
2. **Map questions to attributes.** Stored mappings first (the same buyer template seen before), then a language model with the sector vocabulary. New mappings are confirmed by a person once and reused.
3. **Fill from facts.** Pick the fact that is current for the right product and recipe version. No current fact means the field is marked missing with a request to the customer, never guessed.
4. **Check.** Rules run before review: expired source, recipe version older than the latest, value conflicting with another fact, low extraction confidence.
5. **Review and approve.** The QA lead (or, in Step 2, the concierge team) sees each draft beside its source page and approves, edits or rejects. Edits become corrections.
6. **Render and send.** Approved answers are written into the buyer's own file, then sent by email or uploaded. The Disclosure table records what went out.

> **Allergen and spec safety rules, not configurable.** Allergen, nutrition, ingredient and shelf-life answers always need human approval, at every step. Every such value carries its recipe version and date, and a draft built on a superseded version is blocked, not flagged. "Contains" and "may contain traces" are separate attributes, so a trace warning is never merged away. The language model drafts and maps; it does not decide. Final approval sits with the customer's named QA person in the terms.

### Recommended stack

Python on the back end, because the hard work is reading and writing Excel, Word and PDF files; everything else plain and managed.

| Layer | Recommendation | Why | Swap later if |
|---|---|---|---|
| Hosting | One EU cloud region (for example AWS Frankfurt, or Hetzner or Scaleway for lower cost) | Data stays in the EU; German buyers ask | A large customer demands its own region |
| Database | PostgreSQL with row-level security and pgvector | One store for facts, audit and search; tenant isolation in the database | Never, at this scale |
| File storage | S3-compatible object storage, versioned and encrypted | Every source document kept unchanged, by hash | Never |
| Back end | Python, FastAPI | openpyxl, python-docx, PyMuPDF and pdfplumber for documents | Never |
| Jobs | A Postgres-backed queue (for example Procrastinate) or Celery with Redis | Parsing, extraction and rendering run in the background | Volume outgrows one queue |
| Front end | Server-rendered pages first (HTMX or a light React app) | One screen matters: the approval queue | Customers want a richer app |
| OCR | Tesseract for clean scans; a cloud document service for poor ones | Many certificates arrive as scans | Accuracy falls short |
| Language model | A frontier model through an EU-processing endpoint, under a data processing agreement, with no training on customer data | Question mapping and extraction | Price or quality shifts; the model gateway makes this a swap |
| Email in | A dedicated inbound address per customer through a transactional mail service | Demands arrive by email | Customers want their own mailbox connected (Microsoft 365, Google) |
| Sign-in | A managed auth service with magic links, then SSO | QA leads should not need another password | Enterprise buyers need SAML |
| Monitoring | Error tracking, uptime checks, structured logs | Two people cannot watch servers | Never |

These are categories and examples, not tested choices: check each vendor's current EU region, data processing terms and pricing before signing.

### Build order by step

| Step | What gets built | Gate to pass before the next step |
|---|---|---|
| 1 · Prove (days 0 to 60) | One demo: a spec PDF into a filled buyer template, every value cited. Throwaway scripts only; hours logged per demand. An encrypted folder per partner and a data processing agreement template | 3 firms pay a setup fee or sign an LOI and send real documents |
| 2 · V0 answer layer (months 0 to 6) | The record with the food vocabulary; extraction with page citations; email intake and the answer engine; a thin approval app for partners; renderers for the 2 or 3 commonest buyer templates | Gate 1: 70% or more of drafts approved unedited; 3 of 5 partners pay |
| 3 · V1 self-serve (months 6 to 15) | Self-serve onboarding; expiry alerts; the change impact service; portal agents for the main spec portals; the buy-side mirror; the EUDR and origin module; a machinery sector pack | Gate 2: suppliers join with no sales call; net revenue retention over 100% |
| 4 · V2 network (months 15 to 30) | Verify Once; the distributor hub passing producers' data on to restaurants; the agent-ready record | Gate 3: a second piece adopted with no new sales process |

In Step 1 the founder is the answer engine, with scripts and a model doing the extraction; the logged hours show which part of the work to automate first in Step 2.

### Metrics to instrument

| Metric | Measured from | Target to test |
|---|---|---|
| Team hours per customer per month | Time logged per demand | A few hours a month by month 6 |
| Demands per customer per month | Demand table | At least 4 |
| Draft acceptance rate | Answers approved without edit | 70% or more by month 6 (Gate 1) |
| Correction rate per attribute | Correction table | Falling; high rates show where extraction is weak |
| Time from demand received to sent | Demand timestamps | Under 48 hours |
| Facts expiring in the next 30 days | Fact valid-until dates | Zero lapsed certificates for active customers |

Running costs are guesses to check: in Steps 1 and 2, hosting, email, sign-in and monitoring for a handful of customers should fit in the low hundreds of euros a month, with language model calls the main variable cost. Track model cost per demand next to hours per demand from day one.

---

## 12 Business model, go-to-market and team

Revenue follows the record and the volume of demands answered, not seats. A capped setup fee funds onboarding, a volume-based subscription carries the business, and each new piece is a module added to an account that already pays.

### Pricing by step

| Step | What is charged | Notes |
|---|---|---|
| 1 | Setup fee or LOI (€5,000 to 15,000 by document volume) | Proves willingness to pay before the product exists |
| 2 | Setup fee plus a design-partner subscription | Concierge hours capped per partner |
| 3 | Subscription tiered by demands answered per month; buy-side mirror as an add-on | A firm with 40 packs a month pays more than one with 4 |
| 4 | Modules: disclosure, risk alerts, quoting, resourcing. Invited suppliers join free | Network features stay free until they prove density |
| Beyond | Modules for ordering, matching, coding; enterprise deployment tier | Priced on value per module, never per transaction |

**The metric that says product or services.** Concierge hours divided by subscription revenue, per customer, tracked monthly. If it does not fall, this is a services business wearing a product's clothes.

### Revenue streams

The supplier pays first, because the supplier carries the pain. Buyers and wholesalers become a second payer only once enough suppliers keep their record here. Prices below are the food-first guesses from the [Business model tab of the food-first doc](https://claude.ai/artifact/PhvCP6deB7sACo29dFPH3M#0033bae2-e04f); machinery prices sit higher (setup EUR 5,000 to 15,000). All are to be tested in Step 1.

| Stream | Who pays | Price guess (EUR) | Starts | Role |
|---|---|---|---|---|
| 1. Setup and record build | Supplier | 2,000 to 5,000 one-off, by articles and buyers | Step 1 | Funds onboarding; proves willingness to pay |
| 2. Subscription by demands answered | Supplier | 300 / 600 / 900+ a month for up to 10 / 10 to 30 / over 30 demands | Step 2 | Core recurring revenue |
| 3. Overage | Supplier | About 30 to 40 per demand above the tier | Step 2 | Captures busy months without forcing an upgrade |
| 4. Change-notification service | Supplier | Per change sent to all affected buyers, or included from the medium tier | Step 2 | Monetises job 3 (which customers must I notify?) |
| 5. Buy-side seat | Supplier | About 150 to 250 a month to collect evidence from its own suppliers | Step 3 | Raises revenue per customer; pulls upstream suppliers onto the record |
| 6. Paid modules 1b and 1c | Supplier | Trade evidence (EUDR, origin, CBAM) about 150 to 300 a month; CE files per product family | Step 3 | Regulatory add-ons on the same record |
| 7. Portal agents | Supplier | About 50 to 100 a month per buyer portal filled | Step 3 | Removes the main reason buyers refuse email answers |
| 8. Upstream supplier upgrade | Suppliers invited through stream 5 | Free to answer one customer; paid tier to reuse answers for other buyers | Step 3 | Low-cost acquisition loop |
| 9. Modules 1d and 1e | Supplier | Tender packs per bid plus success fee; quotes per transaction | Step 4 | Expansion inside paying accounts |
| 10. Distributor hub and buyer read access (Verify Once) | Wholesalers, chains, caterers | About 500 to 2,000 a month per hub; annual fee for buyer read access | Step 4 | Network revenue; restaurants and invited suppliers read free |
| 11. Consultant partner programme | Paid out to consultants | 15 to 20% of first-year subscription, or a per-client licence | Step 1 | Channel, not income: lowers acquisition cost |

### Unit economics per customer

A medium-tier customer is worth about EUR 10,700 in year one and pays back its acquisition cost within a few months, but only if team hours fall to about 3 a month by month 6.

| Item | Guess | Basis |
|---|---|---|
| Setup fee | EUR 3,500 | Middle of the food-first range |
| Subscription | EUR 600 a month | Medium tier, 10 to 30 demands |
| Year-one revenue | EUR 10,700 | 3,500 + 12 × 600 |
| Cost to serve, month 6 on | About EUR 190 a month | 3 team hours at EUR 50 plus about EUR 40 AI and hosting |
| Gross margin, month 6 on | About 68% | (600 - 190) / 600 |
| Acquisition cost | EUR 3,000 to 5,000 | About 150 contacts for 15 to 20 conversations and 3 customers |
| Payback | About 1 to 4 months after setup | Setup fee covers most of acquisition |
| Lifetime value | EUR 14,000 to 20,000 gross profit | 2 to 3% monthly churn |

### Revenue scenarios

| Customers | Avg revenue per customer (EUR a month) | Recurring revenue (EUR a year) | Setup fees from new customers that year (EUR) | Team hours a month |
|---|---|---|---|---|
| 10 | 600 | 72,000 | 35,000 (10 new) | 30 |
| 30 | 600 | 216,000 | 70,000 (20 new) | 90 |
| 100 | 800 | 960,000, plus about 60,000 from 5 distributor hubs | 245,000 (70 new) | 300, about 2 full-time people |

**Revenue we refuse.** Selling or pooling supplier data, cross-customer benchmarks, order or marketplace fees, per-seat pricing, open-ended hourly consulting, and charging restaurants or invited suppliers.

### Go-to-market by step

| Step | Motion | Channels |
|---|---|---|
| 1 | Founders in conversation | Cold outreach by job title, industry associations, trade fairs, certification bodies |
| 2 | Founder-led sales to five partners | Referrals from Step 1; one case story per partner |
| 3 | First sales hire from the beachhead industry; product-led spread through the buy-side mirror | E-invoicing implementers and tax advisers as partners; associations; suppliers invited by customers |
| 4 | Account expansion into new modules; network-led acquisition | Customers inviting suppliers; lenders and insurers asking for disclosure |

### Team by step

| Step | Core team | Hire next when |
|---|---|---|
| 1 | Two or three founders: one commercial with sector access, one technical, ideally one from the trade | Gate passed |
| 2 | Founders plus one or two engineers (document AI, rendering) and one operations person running the concierge | Edit rate falls and partners renew |
| 3 | Product lead, more engineers (portal agents, security), first sales lead, customer success | Self-serve onboarding works |
| 4 | Sector leads for new verticals, an estimator for quoting, a data and risk lead, legal counsel for sharing features | Second module adoption is visible |

### Funding shape

- **Steps 1 to 3, bootstrapped.** Setup fees are paid before any software exists; subscriptions and module fees carry the team from there. Keep concierge hours capped so margins grow.
- **Optional growth round after Gate 2**, only to speed up the network and US entry, and only from a position of strength.
- **No round on Step 1 or Gate 1 evidence alone.** The earlier version of this plan raised pre-seed and seed at those points; that was dropped to keep ownership.

The pitch at every stage is the next gate, not the eleven-piece map.

---

## 13 Scope creep and cross-cutting risks

The default answer to any new feature is "later, at the step where it lands".

### Scope-creep watch list

| Temptation | Usually appears | Default answer | What would change it |
|---|---|---|---|
| "Integrate with our ERP" | Step 2, month 3 | Later | A paying customer's renewal depends on it |
| "Can you also score our suppliers' risk?" | Steps 2 to 3 | Step 4, internal signal first | Gate 2 passed and internal signals collected |
| "Can you process our invoices too?" | Step 3 | Beyond; use as a door only | Ordering already runs through us |
| "Just do one more sector" | Any step | One beachhead, then one adjacent | The current sector has passed its gate for two quarters |
| "Help us find new suppliers" | Steps 3 to 4 | Resourcing from evidenced records only, no introductions or fees | Never becomes a marketplace |
| "Show us what others pay" | Step 4 | Never | Never: no cross-customer benchmark |
| "Make it a platform pitch for investors" | Every raise | Pitch the next gate | Gate 3 passed |
| "Can you also collect our overdue invoices?" | Steps 2 to 3 | No; a separate business | Never inside this company |
| "Build us a full procurement suite" | Steps 3 to 4 | No; plug into SAP Ariba or Coupa | Never |
| "Do it for free to get the logo" | Steps 1 to 2 | No; the fee is the signal | Never in Steps 1 to 2 |

### Cross-cutting risk register

| Risk | Affects | Mitigation |
|---|---|---|
| A wrong drafted answer creates legal or commercial liability | All steps | Human approval for anything with weight; every fact sourced and checked for expiry; clear terms that the customer approves and sends |
| A data breach destroys trust | All steps | EU hosting, tenant isolation, encryption, audit logs, ISO 27001 path, least-privilege staff access |
| Language-model provider change, price rise or outage | Steps 2+ | Model gateway with more than one provider; track cost per approved answer |
| A funded competitor repositions to answering on the supplier's behalf | Steps 2 to 4 | Sector depth, renderer library, record depth as switching cost; move fast in the beachhead |
| Regulation shifts again (CSDDD scope, e-invoicing dates) | Steps 3 to 4 | Never pitch a single regulation; map the record to whatever schema is mandated |
| The services trap | Steps 2 to 3 | Capped concierge; hours-to-revenue ratio reviewed monthly |
| The two-sided trap | Steps 3 to 4 | Single-player value first; network features free until density is proven |
| Founder-market fit gap | Step 1 | Founder-fit check before Step 2; switch wedge to A or C if the team fits better |
| Competition-law exposure from sharing between companies | Step 4+ | No price data shared; legal review of every sharing feature |
| Key-person risk inside our own startup | All steps | Practise what we sell: our own decisions and rationale go into a record from day one |

---

## 14 Open decisions and next actions

Five decisions must be made in Step 1. Everything after them depends on the answers.

### Open decisions

1. **Which corridor?** Decided: Germany first, the US in Step 4 (see [Merged decisions](#1b-decisions-merged-from-the-idea-ranking)).
2. **Which beachhead sector inside that corridor?** In the US: industrial and energy contracting on ISNetworld, or commercial construction on Avetta. In the EU: fabricators facing construction or automotive packs, food and beverage co-packers, or electrical and mechanical subcontractors.
3. **Which wedge fits this team?** E (supplier answer layer) by default; A if the team has buyer-side distribution, and A automatically for the cross-border corridors; C if a founder is an ex-estimator.
4. **What numbers go in the hypothesis?** Hours per pack, packs per month, and the price. In the US, anchor the price against what they already pay the prequalification networks and the consultants who manage those accounts.
5. **Raise money now or after Step 1?** Decided: neither. Bootstrap through Step 3; consider a round only after Gate 2.
6. **What thresholds define each gate?** The figures in this plan are proposals to argue with.
7. **Which infrastructure vendors?** A Frankfurt hyperscaler or a European provider; a language model endpoint with EU processing and no-training terms; and which two or three buyer templates or spec portals to render first, picked from the first 20 conversations. See [Tech infrastructure](#11b-tech-infrastructure-for-the-food-beachhead).
8. **Read from recipe software?** Read from customers' recipe or spec software where it exists in Step 2, or wait until a customer asks.

### Next actions (first two weeks)

- Write the two-sentence problem and the hypothesis with numbers
- List 40 target companies in the first-choice sector and the job titles to reach
- Draft the interview guide, including the three uniqueness questions
- Book the first five conversations, at least half outside your own network
- Prepare the data-processing agreement and a secure folder for partner documents
- Sign up to two supplier-profile platforms from the supplier side for the teardown
- Fix the Step 1 decision date: day 60

### Sources

- [Supply-Chain OS: problem and solution space](https://claude.ai/artifact/95qv1gkNHJx2hJY8jbK8JP) (the problem space; all eleven pieces, fifteen sectors and three seats)
- [Supply-Chain OS: solution space memo](https://claude.ai/artifact/B3Z4RkxGaxibKhFHrHFhT6) (the recommendation, wedge analysis, V0, record, gates and risks)
- [Ranked startup ideas](https://claude.ai/artifact/RU6Em16k2ewTJC4cSyoTL4) (the bootstrapped ranking where this concept is the Supplier OS; source of the merged decisions)
- [Supplier OS: tech infrastructure for the food beachhead](https://claude.ai/artifact/16CQtN1GJDWKMZtA3rjV8L) (the working doc behind section 11b, now merged into this plan)
