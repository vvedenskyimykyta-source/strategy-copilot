# Stress tests

Run on every candidate strategy and on the user's current strategy in audits. Record pass/fail with a one-line reason. A strategy that fails any of the first five is not ready. Use the names as they are here: subjectivity is about words, opposites is about choice, do not mix them.

## Core tests (gate G3)

| # | Test | How to run | Fail signal |
|---|---|---|---|
| 1 | **Subjectivity test** (Smith) | Delete every subjective word: good, great, best, leading, premium, seamless, powerful, innovative, world-class, AI-powered. Read what is left. | Nothing meaningful remains. |
| 2 | **Opposites game** (Smith) | Write the opposite strategy. Would a sane competitor choose it? Who would *reject* your strategy? | The opposite is absurd ("we offer bad service") or nobody is repelled → not a choice. |
| 3 | **How cascade** (Smith) | Ask "how?" repeatedly (like 5 whys) until you hit a concrete mechanism. | Answers stay aspirational after 3-4 levels. |
| 4 | **Forced change test** (Smith) | List what an outsider would see the business do differently in 6-12 months. | Nothing visible changes, or "we already do this". |
| 5 | **Sacrifice test** | Name what is given up and which customers are lost. They must be people who buy today or would come without this choice. | No sacrifice named, or you give up somebody you never had. |

## Value tests

| # | Test | Fail signal |
|---|---|---|
| 6 | **Two-question value test** (Smith, later): What do customers get? Can they easily get it elsewhere? | Easy to get elsewhere → commodity. |
| 7 | **Desirability check**: evidence (not belief) that many people want it - reviews, search, behaviour, willingness to pay. | Only internal conviction. |
| 8 | **Five fakes** (see `core-smith.md` §6): process, louder generic value, bolted-on USP, purpose, messaging. | The answer is one of these. |
| 9 | **Value vs non-value**: does the advantage create value for the customer or just extract (e.g. buying distribution)? | Pure non-value - flag it as weaker and less durable. |

## Context tests

| # | Test | Fail signal |
|---|---|---|
| 10 | **Cluster check**: does the claim appear in the cluster map? | 3+ competitors say the same thing. |
| 11 | **True competitor check**: does the strategy beat the real alternative (spreadsheet, agency, ChatGPT, doing nothing), not just named rivals? | Only compared to direct competitors. |
| 12 | **Toilet paper rule**: is the sophistication matched to category interest? | Clever, nuanced strategy in a category nobody thinks about. |
| 13 | **Challenger trap**: is it copying a past challenger whose idea is now standard? | "We are the Dollar Shave Club / Liquid Death / Oatly of X" without a new twist. |
| 14 | **Dolly fit**: does it build on what the company actually is / what the market already rewards? | Requires becoming a different company with no evidence it can. |
| 15 | **AI-commoditization check**: would it still be scarce if a capable AI assistant or a platform bundle did the core task for free? | Value disappears under AI. |

## Coherence tests

| # | Test | Fail signal |
|---|---|---|
| 16 | **Rumelt kernel**: diagnosis + guiding policy + coherent actions all present. | Any element missing; actions pull in different directions. |
| 17 | **Usefulness test**: aligns the whole business, sparks new ideas quickly, understood by everyone. | Teams cannot derive decisions from it. |
| 18 | **Outsider test** (G4): a reader with zero context understands it and can say what you will do. | They ask "what does that mean?" or "how?". |
| 19 | **What would have to be true** (Playing to Win): list conditions about customers, competitors, economics, capabilities. Which are least likely? | A critical condition is unlikely and untested. |

## Output format

```
Strategy under test: "<one sentence>"
Core: 1 ✅ … | 2 ❌ nobody is repelled | 3 ✅ | 4 ⚠ change visible only in messaging | 5 ❌
Verdict: Not ready - fix sacrifice and forced change.
Biggest assumption to validate: …
```
