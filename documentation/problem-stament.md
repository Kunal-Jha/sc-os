# Supply-Chain OS

*Problem and solution space · 9 December 2026 · working name*

Every trading relationship between two companies runs on knowledge that nobody writes down, documents that nobody structures, and trust that gets re-proved from scratch every single time. This is the map of that problem across industries, and the set of pieces that could answer it as one system.

---

## The vision

Two companies that trade with each other build up an enormous amount of shared understanding: who to call, what was agreed and why, what the other side is actually certified to do, how long they really take, what went wrong last year and how it was fixed. Almost none of it is recorded. It lives in two or three people's heads, in email threads nobody can search, and in PDFs attached to messages from 2023.

So the relationship is permanently fragile. A retirement, a resignation, an acquisition, a reorganised purchasing department — any of these resets it to zero, and both sides start re-learning and re-proving things they already knew.

The vision is a system that runs the working relationship end to end and, in doing so, remembers it. The memory is not a side feature; it is the product. The work — quoting, buying, extracting, coding, classifying, invoicing, checking — is how the memory gets filled without anyone being asked to maintain a database.

> **The test for every piece:** does it **do a real job someone is already paying for**, and does it **leave behind knowledge that would otherwise be lost**? A piece that only does the job is a point tool. A piece that only stores data is a database. Every piece here has to do both.

---

## Three structural failures

Strip away the industry detail and the same three failures appear everywhere.

### 1. Memory failure — the knowledge lives in people

The operating logic of a company's supply chain is unwritten: which suppliers are actually reliable, what the approval thresholds really are, which exceptions are tolerated, why a payment term was conceded in 2019, which customer will reject a part for cosmetic reasons.

*Example.* A machinery firm's purchasing lead retires after 22 years. With him go the facts that the usual coater is slow in August but will rush a job if you call the owner directly; that a 2023 batch from one supplier had porosity and why; that one material dealer holds stock when others do not. His replacement rebuilds this over two years of avoidable mistakes, and nobody can quantify what it cost.

*Example.* A regional restaurant group's operations manager leaves. Nobody else knows which produce supplier quietly substitutes a lower grade when the market is tight, or which of the forty suppliers will still deliver on a public holiday.

### 2. Translation failure — everything arrives as a document

Business between companies is conducted in PDFs, scans, spreadsheets and email bodies: invoices, order confirmations, packing lists, certificates of analysis, test reports, drawings, spec sheets, price lists, bills of lading. Each one is read by a human and retyped into a system, then retyped again by the next company down the chain.

*Example.* A building-products distributor keys around 400 supplier invoices a week. The same line items were typed by the supplier when the order was confirmed, and will be typed again by the customer receiving the goods. Three companies, three keystrokes, one piece of information.

### 3. Trust failure — the same facts are re-proved endlessly

Before two companies can trade, one has to prove things about itself: that it is insured, certified, solvent, compliant, not sanctioned, audited, licensed. Every new counterparty asks for the same evidence, in its own format, on its own portal, every year. Nobody can tell whether a certificate is still valid without asking again.

*Example.* A garment factory hosts essentially the same social-compliance audit nine times in a year because nine brands each require their own. The findings are near-identical each time.

*Example.* An electrical subcontractor completes prequalification packs for twelve general contractors: insurance certificates, safety record, licences, bonding letters, financial statements. One person spends a third of their time on it, and the GCs still cannot tell whose cover lapsed last month.

---

## Where a relationship breaks, and what acts there

A trading relationship moves through the same eight stages whatever the industry. Each is a place knowledge is lost today, and a place a piece of the system can act.

| Stage | Today | What acts instead |
|---|---|---|
| 1 · Find | nobody recalls | Record: who we used · Verify Once: evidence |
| 2 · Qualify | asked again | Verify Once: certs · Monitoring: risk check |
| 3 · Price | days of waiting | Quoting and RFQ loop · Record: prices paid |
| 4 · Order | rules in one head | Brain: match, then PO · Record: terms, limits |
| 5 · Make and move | codes guessed | Customs classification · Extraction: documents |
| 6 · Pay | typed by hand | Invoice extraction · Coding and matching |
| 7 · Watch | found out late | Monitoring and scoring · Record: what broke |
| 8 · Renew or replace | start from zero | Record: why it was set · Verify Once: next one |

**The record.** Every stage writes what it learned, so the next turn of the cycle starts from it, not from zero.

---

## The pieces of the puzzle

Eleven problems worth solving. Each is stated as the problem, where it shows up across industries, and the piece that answers it. Several are businesses in their own right; the argument for building them together is that each one makes the others better, and they share one record.

### 1 · Institutional memory

**Problem.** The logic that runs a company's supply chain is unwritten and concentrated in one or two people. There is no handover document because the knowledge was never in a form that could be handed over. Turnover and retirement destroy it permanently.

**Where it shows up**
- A Mittelstand manufacturer where one buyer has run €20M of spend for two decades.
- A hospital materials manager who knows which surgeon insists on which implant brand and why the substitution failed last time.
- A construction firm where the estimator's feel for which subcontractor can actually hit a date is the difference between profit and loss on a job.
- A family distributor where the founder still personally negotiates the three contracts that matter.

**The piece.** A knowledge brain that is extracted deliberately — from invoice and order history, contracts and email threads, plus structured interviews with the people who hold it — and then kept current automatically because every subsequent transaction updates it. Queryable in plain language: *who do we use for hardened shafts, what did we pay, and what went wrong last time?*

### 2 · Portable credentials and trust

**Problem.** A supplier proves the same facts about itself to every customer, separately, repeatedly, forever. A buyer collects the same evidence from every supplier and cannot tell what is still valid. Both sides spend real money on an exercise that produces no new information. And when a certificate lapses, nobody finds out until it matters.

**Where it shows up**
- **Construction:** subcontractor prequalification — insurance, licences, safety record, bonding, financials — repeated for every general contractor, every year.
- **Food and beverage:** a co-packer collecting food-safety certifications, allergen statements and specification sheets from eighty ingredient suppliers, annually, by email.
- **Pharma and medical devices:** supplier qualification dossiers, quality-system certificates, and change-notification agreements that must be re-confirmed and re-filed.
- **Apparel:** the same factory audited separately by every brand that buys from it.
- **Aerospace and defence:** quality accreditations, process approvals and material traceability demanded by every customer in the chain.
- **Anyone selling into the EU:** supply-chain due-diligence declarations, carbon and origin data, and sustainability questionnaires — increasingly demanded of suppliers who have no system to answer them.

**The piece — Verify Once.** The supplier maintains *one* record of itself: identity, ownership, certifications, insurance, licences, audit results, declarations, with expiry dates. It grants permission to the customers it chooses. When something changes or lapses, everyone permitted sees it at once, rather than discovering it at the next audit. Verification stops being a document exchange and becomes a live, shared fact.

This is also how the network grows without selling to it: suppliers are pulled in for free by customers who want their evidence, and once a supplier maintains its record for one customer, it will not want to go back to re-sending PDFs to the rest.

### 3 · Documents into data

**Problem.** The interface between companies is unstructured. Everything of value arrives as a PDF, a scan, a spreadsheet or the body of an email, and a person converts it into data by typing. The cost is not only labour; it is the errors, the delay, and the fact that nothing downstream can reason about information that was never structured.

**Where it shows up**
- Accounts payable in any mid-market firm, keying hundreds of supplier invoices a month.
- A freight forwarder re-keying commercial invoices and packing lists into customs declarations.
- A machine shop reading tolerances off drawings to quote a part.
- A laboratory supplier matching certificates of analysis to incoming batches.
- A wholesaler ingesting supplier price lists that arrive in forty different spreadsheet layouts.

**The piece.** An extraction layer that turns any inbound business document into structured data once, at the point of arrival, and makes it available to everything else. This is the foundation the other pieces stand on: a coded invoice, a customs declaration and a quote all begin as an extracted document.

### 4 · Coding and classification

**Problem.** Codes are the connective tissue of commerce — accounting and cost-centre codes, item and material numbers, commodity classifications, tax codes, customs tariff codes, hazard classifications. Assigning them is tedious, requires judgement, and is done inconsistently by people under time pressure. Wrong codes mean overpaid duty, penalties on audit, blocked shipments, misposted spend, and analytics that nobody trusts.

**Where it shows up**
- An importer whose tariff classifications were set years ago by a clerk and never reviewed, quietly overpaying or underpaying duty on every shipment.
- A chemicals distributor mapping safety data sheets, hazard classes and transport codes for thousands of products.
- A hospital whose item master holds the same product under six different numbers, making spend analysis meaningless.
- Any finance team whose spend report cannot answer "how much did we spend on packaging last year" because coding was inconsistent.

**The piece.** Automated coding and classification grounded in the record: this part, from this supplier, was coded this way last time, for these stated reasons. The system proposes, a human confirms the uncertain ones, and the decision — with its rationale — is retained, so the same judgement is never made twice.

### 5 · Price, quotation and the RFQ loop

**Problem.** Getting to a price is slow on both sides. The buyer waits days or weeks for quotes. The seller cannot quote until its own sub-suppliers respond. Nobody records what was quoted, what was won or lost, or at what price — so the next quote starts from instinct again.

**Where it shows up**
- A fabricator quoting a welded assembly who cannot price it until a coater and a heat-treatment shop reply.
- An engineering contractor assembling a project bid from forty subcontractor quotes on different terms.
- A hospitality group re-tendering food supply quarterly and comparing incomparable price lists.
- A distributor whose customers expect same-day pricing on configured products.

**The piece.** Request-and-quote handling that works in both directions — reading incoming requests, drafting responses, chasing the sub-suppliers a price depends on — against a record of what this company has actually quoted, won, lost and paid. Strictly its own history: never a comparison of one customer's prices against another's.

### 6 · Ordering and execution

**Problem.** Between "we need this" and "it is on order" sits a mess of informal approvals, remembered thresholds, preferred-supplier rules nobody wrote down, and purchases made outside the process because the process is slow. Then nobody tracks whether the promised date is real.

**Where it shows up**
- Maverick spend in any firm where the official route takes three days and the credit card takes three minutes.
- Facilities and maintenance buying, where hundreds of small purchases escape any system at all.
- A plant that discovers a critical part is late only when the line stops.

**The piece.** A procurement engine that runs the request-to-order path inside the company's own encoded rules, matching to the right supplier, drafting the order, and escalating only the genuine exceptions rather than everything. The rules it applies are the ones extracted into the brain, which is why it works where generic automation does not.

### 7 · Money, matching and disputes

**Problem.** Invoices do not match orders. A quantity is short, a price moved, a surcharge appeared, a line was invoiced twice. Resolving each one means reconstructing what was agreed, from memory and an email thread. Disputes stall payment, sour relationships, and consume senior time over trivial amounts. Meanwhile electronic invoicing mandates are arriving market by market, and smaller firms have no way to comply.

**Where it shows up**
- An AP team reconciling a thousand invoices a month against orders raised in a different system.
- A construction firm arguing about variations six months after the work was done.
- A supplier whose cash is held up because the customer's system rejected an invoice format.

**The piece.** Invoice capture, coding and matching against the orders the system itself raised, with the agreement — including the reasoning behind it — sitting in the record. Most discrepancies resolve automatically because the evidence is in one place; the rest arrive at a human already explained.

### 8 · Risk scoring and early warning

**Problem.** Risk is discovered once it has already happened. A supplier goes insolvent, loses a certification, drifts quietly on quality, or has its only plant sitting in the path of a storm — and the first anyone knows is a delivery that does not arrive. Most firms hold no score at all. The ones that do keep a spreadsheet refreshed once a year, which is a photograph of a world that has already moved.

Two blind spots make it worse. The first is **level**: risk is tracked against *suppliers*, but what stops a line is a *component*, and a component's exposure depends on how many sources it has, how substitutable it is, how long a replacement takes to qualify, and who sits behind the supplier. The second is **concentration**: almost nobody can say which parts are single-sourced, or how many of their suppliers sit in the same jurisdiction, the same flood plain, or behind the same sub-tier.

And when a company does commission a risk tool, it usually arrives as a bespoke project — wired to whatever data was to hand, built beside the organisation's own platform rather than on it, and handed over as a repository nobody can maintain. That is the knowledge-loss problem again, this time in the shape of software.

**Where it shows up**
- A tier-two supplier's insolvency that stops three customers' lines, when the warning was visible in its payment behaviour months earlier.
- A single-sourced component whose only plant is in a region hit by flooding, discovered when the shipment fails to arrive.
- A certification that lapsed eight months ago, found during a customer audit rather than on the day it expired.
- Sanctions exposure through an ultimate owner nobody had ever mapped.
- A food recall where tracing a batch back to its ingredient supplier takes days instead of hours.
- A customer or regulator demanding evidence of due diligence from a company with no structured supplier data to build it from.
- A risk dashboard delivered two years ago that nobody left in the building knows how to change.

**The piece.**

*Two halves of the signal.* *Internal* signals are the ones only you have, and this system already holds them as a by-product of doing the work: delivery dates actually achieved against those promised, quality incidents and their causes, price drift, responsiveness, dispute history, spend concentration, single-source exposure, and certificate expiry straight from Verify Once. *External* signals are available to everyone but assembled by almost nobody: financial distress indicators, ownership and sanctions screening, legal and regulatory action, trade and tariff change, logistics disruption, natural-hazard and geospatial exposure at specific sites, labour and political events.

*Scored at two levels.* *Supplier risk* asks whether this company can keep trading with you. *Component risk* asks whether this part can keep arriving — a function of sourcing concentration, substitutability, lead time, cover, and the sub-tier standing behind it. The second is the level at which production actually stops, and the level most tools never reach.

*The output is the change, not the score.* A static score is a report that gets filed. What operations needs is: this moved, here is why, here is what it affects, and here is what you did the last time it happened. The record supplies that last part, so an alert arrives with its own history attached.

> **Signal flow.** Internal signals (on-time vs promised, quality incidents, single-source exposure) and external signals (financial distress, sanctions and ownership, hazard at the site) feed scoring at two levels (supplier risk, component risk), which produces an alert on change — not a score, a delta: what changed, why, what it affects, what you did last time — all written back to the record.

**Why it belongs here rather than standalone.** The internal half of the signal is the hard half to get, and a standalone risk tool has to beg every other system for it — which is why most end up fed on stale exports and quietly stop being believed. Here it is already present. Live credentials turn an expiring certificate into a risk event rather than an annual audit finding. And when an alert fires, the response is in the same record: the qualified alternative is already evidenced, so the warning and the remedy are not two separate projects.

It also answers the maintenance problem. Risk scoring commissioned as a project decays, because the data beneath it stops being refreshed and the people who wired it move on. Built as a capability on a record that daily work keeps current — and sitting on the platform the organisation already runs, its cloud, its data platform, its identity provider, rather than beside it — it survives without anyone maintaining it as a separate thing. Risk is not a dashboard to be delivered. It is a property of a record that is already being written.

### 9 · Resourcing without being a marketplace

**Problem.** When a supplier fails, a tariff changes the economics overnight, or a customer demands dual sourcing, finding and qualifying a replacement takes months. Most of that time is not spent choosing — it is spent re-collecting documents and re-learning capabilities that the new supplier has already proved to somebody else.

**Where it shows up**
- Reshoring and nearshoring programmes that stall at supplier qualification.
- A component shortage where the alternative source exists but cannot be approved fast enough.
- A customer audit that requires a qualified second source before an order is placed.

**The piece.** Because credentials are portable and performance history is structured, a candidate supplier arrives already evidenced — qualification becomes days rather than months. We never take the order, route work, or charge for introductions. We shorten qualification; we do not intermediate the trade.

### 10 · The customer side of the same amnesia

**Problem.** Everything above has a mirror image facing the customer. Why that discount was agreed, which specification revision they are actually on, what they complained about in 2024, who signs off, how their forecasts behave — all of it sits with one account manager. When that person leaves, a profitable relationship becomes a cold one.

**Where it shows up**
- A packaging manufacturer whose key-account manager takes twenty years of context to a competitor.
- A component maker obliged to notify customers of process changes who cannot reliably say which customers are affected.
- A service firm re-pitching an existing client because nobody can find what was promised at the last renewal.

**The piece.** The same record, facing outward. Note the symmetry: every company is simultaneously somebody's customer and somebody's supplier. The identity a firm maintains for its own customers through Verify Once is the same identity its suppliers maintain for it. One record serves both roles, which is what makes this an ecosystem rather than a tool.

### 11 · Everyone else who asks for evidence

**Problem.** Customers are not the only ones demanding proof. Customs brokers, auditors, certification bodies, insurers, lenders and prospective acquirers all ask for overlapping evidence about the same company and its chain, each in their own format, each from scratch.

**Where it shows up**
- A lender underwriting working capital against receivables, asking for customer concentration and payment history.
- An insurer pricing trade credit or product liability.
- A certification body re-auditing what another body audited eight months ago.
- Due diligence on an acquisition, where supplier contracts and dependencies have to be reconstructed manually.

**The piece.** Permissioned disclosure from the record, granted and revoked by its owner. The company decides who sees what, and for how long. This is an extension of Verify Once, not a data business: nothing is sold about a company to anyone it has not authorised.

---

## The same spine, across sectors

The three failures are industry-independent. What changes is which piece bites first and what the evidence is called. Mid-market and traditional industries feel it worst, because they have the document load of a large company and the back office of a small one.

| Sector | Sharpest pain | Pieces that bite first |
|---|---|---|
| Machinery & metal fabrication | Slow multi-process quoting; one estimator holds the costing logic | Quoting, memory, extraction |
| Construction & trades | Endless subcontractor prequalification; who actually shows up on time | Verify Once, memory, monitoring |
| Food & beverage | Certificates and allergen specs from hundreds of suppliers; recall traceability | Verify Once, extraction, monitoring |
| Pharma & medical devices | Supplier qualification dossiers; change notifications; audit readiness | Verify Once, memory, monitoring |
| Automotive tier 2–3 | Requalification packs; customer-imposed documentation; insolvency contagion | Verify Once, monitoring, coding |
| Chemicals & plastics | Hazard and transport classification; safety data sheet management | Classification, extraction, Verify Once |
| Apparel & textiles | Repeated factory audits; origin and sustainability claims | Verify Once, monitoring |
| Electronics | Approved vendor knowledge; allocation and substitution decisions | Memory, resourcing, monitoring |
| Distribution & wholesale | Price lists in forty formats; invoice volume; item master chaos | Extraction, coding, quoting |
| Hospitality & restaurant groups | Weekly price movement; paper invoices; silent substitutions | Extraction, memory, ordering |
| Healthcare providers | Contract and item master sprawl; clinician preference knowledge | Coding, memory, ordering |
| Energy & renewables projects | Long-lead equipment; contractor qualification; schedule risk | Verify Once, monitoring, quoting |
| Logistics & freight forwarding | Document re-keying; tariff classification; customer evidence requests | Extraction, classification, disclosure |
| Public sector & utilities | Tender compliance documentation; supplier eligibility proof | Verify Once, disclosure |
| Facilities & maintenance | Maverick spend; hundreds of small suppliers; no record of anything | Ordering, extraction, memory |

---

## Three seats at the same table

The problem looks different depending on where you sit, which matters because the same system has to be worth using from all three seats.

| Seat | What hurts | What they get |
|---|---|---|
| The buyer | Knowledge concentrated in one leaving person; manual document work; no view of risk; qualification takes months | A brain that runs buying and remembers it; live supplier evidence; alerts that matter |
| The supplier | Proving the same facts forever; chasing POs and payment; rejected invoices; portals | One maintained identity, many customers; faster qualification and quoting; fewer disputes |
| Everyone who asks for proof | Reconstructing evidence from scratch for customs, audit, lending, insurance | Permissioned, current evidence straight from the owner's record |

The crucial point: these are not three customer segments. They are three roles the *same* mid-market company plays. It buys, it sells, and it is asked for proof. A system that serves only one seat leaves two thirds of the pain untouched — and misses the reason the record compounds.

---

## Why this becomes possible and urgent now

- **The retirement cliff.** The generation holding the undocumented knowledge in European industry is leaving, in volume, over the next decade. The loss is now a board-level risk rather than an inconvenience.
- **Machines can finally read.** Extracting meaning from a messy drawing, a scanned invoice or a twenty-year email archive became reliable and cheap only recently. The extraction and encoding layer was not buildable at this cost before.
- **Failed AI pilots have created budget and frustration.** Companies that bolted an agent onto one step discovered it had no idea how they operate. That is a market that has already been told to act and already knows the obvious approach fails.
- **Regulation is forcing supplier data into structure.** Supply-chain due diligence, carbon and origin reporting, deforestation and product-passport rules, and phased electronic-invoicing mandates all demand structured facts about suppliers that most mid-market firms cannot produce. The specifics keep shifting, but the direction is one way.
- **Trade volatility made classification and resourcing strategic.** Tariff changes move margins, so codes and second sources matter commercially, not just administratively.
- **Disruption stopped being exceptional.** Pandemic, war, tariffs, drought, port closures and single-source shocks arrived close enough together that resilience became something customers, insurers and regulators ask about directly, rather than an internal nicety.
- **Nobody owns this layer.** ERPs record transactions, point tools do one step, consultants build the knowledge and leave with it. The space between companies is unclaimed.

---

## What it adds up to

One system across the whole supplier–vendor–customer relationship. Every band does real work, and every band writes to the one record beneath it.

- **Suppliers ↔ You ↔ Customers ↔ Auditors, brokers, lenders**
- **Buy side:** Extraction · Procurement brain · Match → order → pay
- **Sell side:** Request intake · Quoting · Order · Shipping · Customer invoicing
- **Across both:** Verify Once · Classification · Coding · Monitoring · Disclosure
- **The record:** How you buy and sell, why each term was agreed, what is certified, and what went wrong. It stays when a person leaves, a supplier is acquired or a customer reorganises.

Read bottom-up, the argument is simple. The record is the asset. The bands above it are the reason the record gets filled, because each one does work a company already pays people to do. And the relationship across the top is what makes the record worth more than a database: the same facts, maintained once, serve everyone entitled to see them.

---

## What product-market fit would look like

### Who feels this hardest

Mid-market firms, roughly fifty to five hundred people, in traditional industries with physical goods, many counterparties and heavy documentation. They are large enough to have real complexity and real spend, and small enough that the back office is two people and the institutional knowledge is one. They are usually owner-managed, so a decision can be made in a single conversation. Enterprises have teams and systems; micro-businesses have neither the volume nor the budget. The middle is both the most painful and the least served.

### Why they would buy

Three distinct buying motives, which is unusual and useful. An **operational** one: the work is manual and expensive. A **risk and compliance** one: a customer, an auditor or a regulator is demanding assurance or evidence they cannot produce. An **existential** one: a key person is leaving and the knowledge goes with them. Different buyers respond to different framings of the same product, and the compliance motive in particular comes with a deadline attached.

### What fit actually looks like

- People *query the record* unprompted — it is consulted before a negotiation, not just filled during work.
- A customer turns on a second and third piece without a new sales process, because the record makes each one cheaper to adopt than the last.
- Suppliers maintain their own entries without us selling to them, because their customers asked.
- A customer survives a key departure and says so.
- Churn approaches zero, because extraction would cost more than the subscription.

### The shape of the business

Value concentrates in the record, so revenue should follow the record rather than seat count: a meaningful upfront engagement to extract and structure the knowledge, then a subscription that grows as pieces switch on, with suppliers joining free because their presence makes the record more valuable to the paying side. The upfront work is deliberately consultative — that is the step everyone else skips, and the reason their automation fails.

---

## What we don't build

- **Not a marketplace.** We never take the order, route work, or charge for introductions. The moment we intermediate the trade, we compete with the customers whose trust the record depends on.
- **Not a cross-customer price benchmark.** Prices are consistent enough across these trades that a benchmark adds little, and selling one customer's prices to another converts trust into a weapon. Intelligence stays strictly within the customer that generated it.
- **Not an ERP replacement.** The ERP records what happened. This holds why it happened, what was agreed, what is proved, and what was learned — the things no transaction system was built to carry.
- **Not a data business.** Nothing about a company is disclosed to anyone that company has not explicitly permitted.
