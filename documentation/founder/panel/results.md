# Buyer panel: Supplier answer desk for food producers (working name Supply-Chain OS)

**0 buy · 20 pass** (0% buy) out of 20 simulated buyers. Seed 7, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

## By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| MD of a producer of 50 to 250 staff | 4 | 0%  (thin) |
| QA lead at a producer of 50 to 250 staff | 7 | 0%  (thin) |
| Owner or MD of a producer of 20 to 49 staff | 4 | 0%  (thin) |
| QA lead at a producer of 20 to 49 staff | 5 | 0%  (thin) |

## By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Manageable load | 5 | 0%  (thin) |
| Wary of new vendors | 2 | 0%  (thin) |
| Already has software | 3 | 0%  (thin) |
| Evaluating AI tools | 2 | 0%  (thin) |
| Allergen cautious | 4 | 0%  (thin) |
| Drowning in demands | 4 | 0%  (thin) |

## By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| $90,000 and up | 7 | 0%  (thin) |
| under $63,000 | 6 | 0%  (thin) |
| $63,000 to $90,000 | 7 | 0%  (thin) |

## Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| trust | 12 | "Filling these forms means handing over specs, recipes and supplier documents, and I will not give those to a new company that has no reference customer. There are software tools that already do this, so I would look at those first." (P002) · "I won't commit 2,000 to 5,000 euros of unbudgeted setup to a new company with no references, when a wrong allergen or spec value goes to my key customer under our name. I am already looking at tools like turnus.ai and Passionfruit and would want to compare first, though I might send you that changed spec template for the free trial." (P007) |
| need | 5 | "We get a few forms a month and we manage by copying from last year's answers, so 2,000 to 5,000 euros setup plus 300 a month is too much for that. With the recipe change, old answers need checking anyway, but I am not handing that to a new company with no references." (P001) · "We get a few forms a month and mostly copy last year's answers, so it's a manageable load. Paying thousands for setup plus 300 a month to a company with no references, when my QA person still has to check it, doesn't add up, even with us a person short." (P004) |
| habit | 1 | "Our recipes and specs already sit in our software and I expect that to cover this; a new template is a one-off mapping job, not a reason to pay a setup fee and a monthly fee to a company with no references. Half our customers force us into their own portals anyway, and you don't fill those." (P003) |
| convenience | 1 | "I'm already behind, and with our data scattered and partly out of date I'd first have to collect and clean it, then still check every value myself. I'm not asking my boss for a setup fee plus 600 a month for a new company with no references on that basis." (P011) |
| timing | 1 | "I am behind on forms, but with the IFS audit a few weeks away I cannot spend time collecting and cleaning documents for a setup. And I am not putting a few thousand euros in front of my boss for a new company nobody else has used yet." (P017) |

## Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |

## What would flip a no

- No setup fee, written and insured liability for transcription errors, and proof on our own forms that after a recipe change it flags every outdated value and every affected customer.
- Two or three German food producers of our size that I can phone, who have used it for some months without errors or data problems, plus a signed confidentiality and data processing agreement.
- The free test form comes back in the customer's new template with no errors, pulled straight from our existing system with no setup project, and a comparable food producer confirms it works.
- A free trial on one of our real, awkward forms showing that checking it takes my QA person a few minutes instead of hours, with no setup fee and monthly cancellation.
- No setup fee and pay per form without a subscription, after the free one comes back correct and saves my QA person real time.
- No setup fee and paying per form, after the free one showed that checking it took me a fraction of the time of doing it myself, with no wrong allergen or specification values.
- A free filled form that my QA lead finds nearly error-free with correct source links, followed by a monthly trial with no setup fee that I can cancel any month.
- A free test on a real, nasty allergen form after the audit where every value is correct, linked to the current document version, gaps are flagged instead of guessed, and checking it takes me a fraction of the time, with no large setup fee.
- No setup fee and pay per form with monthly cancellation, plus a signed NDA and data processing agreement stating who sees our recipes and that they are never used for training, ideally with one food producer as a reference.
- No setup fee and pay per form, after the free test on one of our real specifications comes back with every allergen value correct and traceable to the right, current document.
- The free form, done from our messy files as they are in under an hour of my time, with outdated or conflicting values clearly flagged and everything correct when I check it.
- A German food producer of our size that has used it for some months and tells me on the phone the values were correct, together with a signed confidentiality and data agreement that excludes AI training on our data and says who is liable for errors.

20 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## Moderator notes (read with the numbers above)

- Quick panel: 20 simulated buyers, so every group is thin. No group differs; all passed.
- Income figures are salaries in euros; the tally script prints "$".
- The pitch stated "no reference customers" and "portals not filled automatically", and the cards seeded doubts and two competitor names. Some objections reflect those inputs, not independent findings.
- Median monthly price answers (EUR): too cheap 100, bargain 200, expensive 425, too expensive 675. All 20 are from non-buyers.
- In the flip answers, about 13 of 20 asked for no setup fee and about 7 asked for a reference customer.
- Next test: the same seed and cards with a changed pitch (no setup fee, pay per form, written data and liability terms), then real conversations.
