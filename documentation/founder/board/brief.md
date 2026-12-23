# Board brief: Supply-Chain OS (Supplier OS)

Condensed from the founders' problem memo and product definition plan (December 2026). Today is 23 December 2026. Everything below is the founders' claim or guess unless stated otherwise. No customer has been signed; no product code exists. The plan is at its Step 1 (validation).

## The idea
Mid-market companies answer the same evidence demands again and again, for customers, auditors, insurers and lenders, each in a different format. The product keeps the company's facts in one record (each with source and expiry), drafts each answer in the buyer's own format, and a person at the company approves it. Corrections flow back into the record. Long-term vision: an eleven-piece supply-chain operating system (institutional memory, portable credentials, extraction, coding, quoting, ordering, invoice matching, risk scoring, resourcing, customer-side memory, permissioned disclosure) built on that record.

"Never": marketplace, cross-customer price benchmark, ERP replacement, data business, buyer-side procurement suite.

## Beachhead
- Germany. Food producers, 20 to 250 staff, supplying chains, caterers, hotel groups, wholesalers (not those delivering to independent restaurants). The plan also says the sector is chosen in Step 1 between food producers and machinery suppliers (about 10 conversations each), food alone if the founders have no industry contacts. Construction subcontractors are the named strong alternative.
- Demands: IFS or BRC certificates, product specs, allergen declarations, buyer self-assessments, PPWR packaging data, EUDR data.
- Qualifying volume assumption: at least 4 demands a month per customer.
- Daily user: QA lead / commercial administrator. Economic buyer: owner / MD, pitched on revenue defence ("you lose bids because the pack took nine days").
- Ideal customer elsewhere in the plan is described as 50 to 500 people.

## Roadmap (each step gated by evidence)
1. Prove (days 0-60): no code except one demo (spec PDF into filled buyer template, every value cited); 15-20 conversations; gate: 3 companies pay setup fee or sign LOI and hand over real documents.
2. V0 (months 0-6): email intake, record, drafted answers, approval queue, trained generalists with AI behind it plus one domain specialist sign-off; 5 design partners. Gate 1: 70%+ drafts approved unedited, 3 of 5 paying.
3. V1 (months 6-15): self-serve, portal agents, expiry alerts, buy-side mirror (same engine for requests a company sends to its own suppliers), EUDR/origin/CBAM module, CE technical file module for machine builders, adjacent sector. Gate 2: suppliers join with no sales call.
4. V2 (months 15-30): Verify Once (buyers read live answers), permissioned disclosure, risk alerts, quoting, tender packs, distributor hub, US entry.
5. Month 30+: ordering, matching, coding, external risk, all 15 sectors.

## Safety and tech
Allergen, nutrition, ingredient, shelf-life answers always need human approval; drafts on superseded recipe versions are blocked. Final approval sits with the customer's named QA person in the terms. EU hosting, Python, PostgreSQL with row-level security, frontier LLM via EU endpoint, no training on customer data.

## Money (all untested)
- Setup EUR 2,000-5,000 (food); an older section says EUR 5,000-15,000 (machinery prices are higher).
- Subscription EUR 300/600/900+ a month for up to 10 / 10-30 / over 30 demands; overage 30-40 per demand.
- Later streams: buy-side seat 150-250/month, regulatory modules 150-300/month, portal agents 50-100/month per portal, distributor hub 500-2,000/month, consultant partners paid 15-20% of first-year subscription.
- Medium customer: year-one revenue EUR 10,700; cost to serve from month 6 about EUR 190/month (3 team hours at EUR 50 plus EUR 40 AI/hosting); gross margin about 68%; acquisition cost EUR 3,000-5,000 (about 150 contacts for 15-20 conversations and 3 customers); monthly churn assumed 2-3%.
- Scenarios: 10 customers = 72k recurring/year; 30 = 216k; 100 = 960k plus about 60k from 5 distributor hubs.
- Bootstrapped through Step 3. Founding team planned as two or three (commercial with sector access, technical, ideally one from the trade); actual team not stated.

## Competition as the founders describe it
- Today's default: spreadsheets, shared drive, one person's memory.
- Supplier-profile platforms: Graphite Connect, SupplyPassport, Risk Ledger, IntegrityNext.
- Buyer-side risk tools: Interos, Prewave, Everstream, Exiger, Resilinc.
- Procurement agents and suites: Magentic, Pivot, Didero, Freehand, SAP Ariba, Coupa, Zip, Oro Labs, Levelpath.
- RFP / questionnaire response tools: Responsive (from about USD 5,000/year), Loopio, Conveyor, Arphie, Inventive AI. They serve software and services vendors.
- US prequalification networks (ISNetworld, Avetta, Veriforce): suppliers already pay about USD 450-2,500/year each, which the founders cite as proven willingness to pay in the US. Germany has no equivalent existing budget line; the founders chose Germany anyway for founder access.
- Choco is named as serving restaurant order intake.
- EcoVadis is cited as having built a USD 1B company on a "suppliers pay, buyers pull others in" pattern with one evidence type.
- Regulators may build free trust layers (the EU CBAM installations portal is named).

## Why now (founders' claims)
Retirement of the people who hold the knowledge; LLMs can now read messy documents; EUDR, PPWR, CBAM, CSDDD, e-invoicing and Machinery Regulation demands; failed AI pilots.

## Open decisions listed by the founders
Sector; wedge (supplier answer layer by default, buyer-side as fallback); hypothesis numbers; gate thresholds; vendors; whether to read from recipe software.
