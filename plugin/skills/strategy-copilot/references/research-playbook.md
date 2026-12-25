# Research playbook

You do the research with whatever tools exist (web search, page fetch, browser, connectors such as an ads library, analytics or CRM). Aim for evidence the strategy can stand on, not volume. Stop when each G1 item is covered with sources.

## Contents
1. Research plan
2. Cluster map method
3. Competitive alternatives & true competitor
4. Voice of customer mining
5. Demand & market signals
6. AI shift check
7. Sources by business type
8. When tools are blocked
9. Synthesis

---

## 1. Research plan (write it first, 5 lines)
- Candidate categories (1-3) and search terms people would use
- Competitor seed list (user's + your search)
- Where the target customer talks (communities, review sites)
- What evidence each G1 item needs
- Time box: Quick ≈ 10-15 searches; Full ≈ 25-50 searches/fetches. These are minimums, also when the user is away and said "make assumptions"

Run independent searches in parallel.

## 2. Cluster map method
1. Find 8-15 players (Quick: at least 5): direct competitors, adjacent tools, big platforms with a "good enough" feature, notable new AI-native entrants.
2. For each, capture from their homepage/app-store page/pricing: hero headline, subheadline, top 3 claims, target customer, pricing model and entry price, proof used.
3. Tag claims into themes (e.g. "save time", "AI-powered", "all-in-one", "easy", "personalised", "affordable").
4. Count frequency. Themes claimed by ≥40% of players = **the cluster**. Note what nobody claims.
5. Optional strategy canvas (`options-generation.md` C): factors × offering level.

Table:
| Player | Hero claim | Top claims | Target | Price model | Proof | Cluster tags |

## 3. Competitive alternatives & true competitor
Ask: "If this product did not exist, what would the customer do?" Check:
- Other products in the category
- Adjacent categories solving the same job differently
- Services (agency, freelancer, consultant, coach)
- In-house: a person, a spreadsheet, a template, a manual process
- Generic AI (ChatGPT/Claude + a prompt), built-in platform features
- Doing nothing / tolerating the pain
- Where else the same money/time/attention goes (Smith's true competitor - can be far outside the category)

Mark which one the target segment uses most (evidence from reviews/forums).

## 4. Voice of customer mining
Sources: competitor reviews (1-3★ show unmet needs; 5★ show what is valued), Reddit/forums/Discord/Telegram, YouTube/TikTok comments, Q&A sites, support communities, social posts, job posts (show what companies struggle with).

Extract into a table: | Quote/paraphrase | Source link | Pain / workaround / desired outcome / switching trigger / objection | Segment |

Look for: repeated pains, workarounds (strong signal of unmet need), switching triggers, "I wish it…", what people praise in alternatives outside the category, anxieties that block buying.

Apply JTBD forces (`interviews.md`): push of the current situation, pull of the new, anxiety, habit.

## 5. Demand & market signals
- Search interest trends for problem terms (not just brand terms)
- Community size and activity
- Ad activity: who advertises, which angles, how long ads run (long-running ads ≈ working angles). Use an ads library connector if available.
- Pricing landscape: range, models, free tiers
- Funding/new entrants in the last 12-24 months
- Market size only if reliable sources exist; otherwise skip - never invent.

## 6. AI shift check
- Which parts of the job can generic AI or platform features already do "well enough"?
- Which components are moving to commodity (lightweight Wardley table, `defensibility-ai.md`)?
- What becomes scarce as a result (trust, verification, proprietary data, workflow integration, taste/curation, accountability, community, distribution)?
- Do customers show AI fatigue/skepticism in reviews? (Often yes - "AI" in messaging can reduce purchase intent.)

## 7. Sources by business type

| Type | Where to look |
|---|---|
| **B2B SaaS** | G2, Capterra, TrustRadius reviews; competitor pricing pages & changelogs; LinkedIn posts and job ads; Reddit (r/SaaS, role subreddits), Hacker News; integration marketplaces; analyst/benchmark blogs |
| **Mobile apps (B2C)** | App Store / Google Play listings and reviews; Reddit; TikTok/YouTube/Instagram comments and creator content; Meta Ad Library / TikTok Creative Center; app ranking sites |
| **D2C / e-commerce** | Amazon reviews & Q&A; Trustpilot; ad libraries; TikTok Shop; forums; retailer listings |
| **Services / agencies** | Clutch, Google reviews, LinkedIn, case-study pages, proposals/pricing pages, Upwork/Fiverr listings (show commoditized offers) |
| **Marketplaces / platforms** | Both sides: supply-side forums and reviews + demand-side reviews; take-rate and fee discussions |
| **Local / offline** | Google Maps reviews, local forums, delivery platforms, social |

## 8. When tools are blocked
Some sites refuse fetching (app stores, Amazon, LinkedIn). Then: use the search results and tag them [search result only]; try alternative mirrors of public data (review aggregators, press coverage); use a browser tool if available; or ask the user for screenshots/exports. Never fabricate what you could not read - mark the gap.

## 9. Synthesis
Fill `templates/research-brief.md`:
- 5-8 key findings, each tagged [verified]/[search result only]/[inferred]/[assumption]
- The cluster in one sentence ("Everyone here promises…")
- The most-used alternative and the true competitor
- Top unmet wants
- AI shift implications
- Open questions → validation tasks
- Source list
