# Buyer panel: Supplier answer desk for food producers (working name Supply-Chain OS)

**5 buy · 15 pass** (25% buy) out of 20 simulated buyers. Seed 7, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

## By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| QA lead at a producer of 20 to 49 staff | 5 | 40%  (thin) |
| MD of a producer of 50 to 250 staff | 4 | 25%  (thin) |
| Owner or MD of a producer of 20 to 49 staff | 4 | 25%  (thin) |
| QA lead at a producer of 50 to 250 staff | 7 | 14%  (thin) |

## By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Drowning in demands | 4 | 75%  (thin) |
| Evaluating AI tools | 2 | 50%  (thin) |
| Allergen cautious | 4 | 25%  (thin) |
| Manageable load | 5 | 0%  (thin) |
| Wary of new vendors | 2 | 0%  (thin) |
| Already has software | 3 | 0%  (thin) |

## By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| $63,000 to $90,000 | 7 | 43%  (thin) |
| under $63,000 | 6 | 17%  (thin) |
| $90,000 and up | 7 | 14%  (thin) |

## Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| habit | 7 | "We get only a few forms a month and copy from last year's answers, so it's manageable. My job right now is telling customers about the recipe change, and with a new company with no references I'd still have to check every allergen line myself." (P001) · "Our specs and recipes already sit in our software, and half our customers make us use their portals, which you don't fill. For what is left I would still have to check every value myself, and I don't want to set up a second route for that." (P003) |
| trust | 6 | "Spec forms mean handing over recipe and supplier details, and I won't do that with a new company that has no references, even with an agreement and a free first form. It's a quiet week, so I can fill them in myself, and I'd look at established software first." (P002) · "I'd check every allergen value against the source anyway, and with an IFS audit a few weeks away I'm not handing customer forms and our spec data to a new company with no references. I might try the free one on a form I've already filled, but I wouldn't pay yet." (P008) |
| need | 1 | "I only get a few forms a month and copy most of it from last year's answers, so the load is manageable. With the IFS audit a few weeks away, I am not going to start sending our documents to a new company with no references." (P005) |
| convenience | 1 | "I am behind, and before you could fill anything I would have to dig out our specs and certificates, check which are current and get an agreement signed. I might send the free form when I get a quiet hour, but I am not committing to paid ones this month." (P011) |

## Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |
| convenience | 3 | "At 40 euros a form with no setup or subscription I don't need a budget line, and a key customer has just changed its template, so I'd send that one as the free test and pay for a few more only if my QA person finds it needs little correcting." (P007) · "With a recipe change and several customers to update, I'd try the free form on a real specification, and at 40 euros with nothing to cancel I might pay for one or two more that aren't portal ones. I would still check every allergen value myself." (P014) |
| need | 2 | "I'm behind on forms, and at 40 euros with no subscription and the first one free I can test it on the changed template and pay for a few more if the values hold up. It only helps with the files, not the portals, so I wouldn't send everything through it." (P016) · "I'm behind on forms and the audit is coming, so I'd try the free one, and if the values really trace back to our documents I'd pay for one more urgent one. No subscription means I can stop without asking anyone for a budget line." (P017) |

## What would flip a no

- A free first form on one of the customers affected by the recipe change that correctly flags every outdated value and saves my QA person real time, plus one German food producer I could phone as a reference.
- A reference from a German food producer of our size that has used it for some months, whose QA lead I can phone myself.
- A food producer like us that has used it for a few months and can confirm the filled forms were correct, including after a customer changed its template.
- A German food producer like ours telling me that checking your filled form takes a few minutes instead of the hours it takes to fill it, with no wrong values over several months.
- Two or three German food producers of our size who have used it for some months and confirm the filled forms were correct and accepted by their customers, after which I would try the free form in a quieter week.
- The free form on the new template comes back nearly complete, with every source link correct, and checking it takes a quarter of the time it takes us to do it ourselves.
- A free test on an already-completed form coming back with zero allergen errors and source links that let me verify each value in a few minutes, plus a reference from a food producer like us.
- A reference from a German food producer like ours that has used it for some months, confirming that supplier and recipe data stayed protected and that the filled forms needed hardly any corrections, especially after a recipe change.
- A reference from a comparable German food producer showing that allergen values came back correct and traceable over several months.
- A free real form, built from a messy folder I can dump on you without sorting it, that comes back mostly filled and correct and saves me clearly more time than checking it costs.
- A food producer like us that I can phone, who has used it for some months and confirms that the allergen values were right against the sources and that their data stayed confidential.
- Two or three comparable German food producers I can phone, who have used it on real customer specifications without errors or data problems and with little preparation work on their side.

Buyers say they would buy **2.4 times** in the first month on average.

20 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## Comparison with the first run (same 20 cards)

| | First run ([panel/](../panel/results.md)) | This run |
|---|---|---|
| Offer | EUR 2,000 to 5,000 setup, then EUR 300 to 900+ a month | No setup, no subscription, EUR 40 per form, first free, signed data terms |
| Buy | 0 of 20 | 5 of 20 |
| Paid forms in first month | 0 | 12 in total (2.4 per buyer), about EUR 480 |

## Moderator notes

- Buyers: 3 of 4 "drowning in demands", 1 of 2 "evaluating AI tools", 1 of 4 "allergen cautious". None of the manageable-load, software-owning or vendor-wary buyers bought.
- All 5 yes answers depend on the free form coming back right.
- 12 of the 15 who passed asked for a reference from a comparable food producer.
- Price and terms changed together, so this run cannot say which mattered. 20 simulated buyers is a thin sample.
- Per-form price answers (median, EUR): too cheap 10, bargain 25, expensive 60, too expensive 100. Not comparable with the monthly answers of the first run.
- Economics to check: at the plan's EUR 50 per team hour, EUR 40 covers at most 48 minutes of team time per form, before AI, hosting and sales costs.
