<a href="https://strategy.nickvvedenskyi.com"><img src="public/cover.png" alt="We are a leading provider of innovative, high-quality solutions for modern teams, with the empty words crossed out. So what is left?" width="100%"></a>

# Strategy Copilot

**A strategy partner for Claude that argues with you.** It researches the market, tests your idea and ends with 1 page you can use on Monday.

[**Try the page, strategy.nickvvedenskyi.com**](https://strategy.nickvvedenskyi.com). Write what makes your company different and see what is left when the empty words are crossed out. Then come back for the skill, it does the real work.

Ask an AI chat for a strategy and it agrees with everything you say, then gives you 40 bullet points. I wanted the reverse. Somebody who reads the reviews of my competitors first, asks "who will not buy because of it?", and does not let me go further with "we are better".

## Install

**Claude app.** In Settings, Capabilities, turn on code execution and file creation. Then open Plugins in the sidebar, press Add and Add marketplace, paste `vvedenskyimykyta-source/strategy-copilot` and add the plugin. In the older menu it is Customize, Plugins. Or [download the file](https://strategy.nickvvedenskyi.com/strategy-copilot.zip), do not unpack it, and choose Upload plugin there.

**Claude Code.**

```bash
claude plugin marketplace add vvedenskyimykyta-source/strategy-copilot
claude plugin install strategy-copilot@nick-vvedenskyi
```

Then write to it as to a person.

> We make a payroll app for restaurants, 30 paying customers, stuck since spring. Look at our strategy.

> I want to open a language school for people who already failed 2 courses. Help me with the strategy, a quick version first.

Treat the first answer as a draft. It marks what it read on a page and what it guessed. Open the links before you bet money on it.

## What happens

| | You did not launch yet | You already have customers |
|---|---|---|
| Starts with | what you have that others do not | your current strategy, from your site and your words |
| Studies | what the market promises, what people buy instead, what they complain about | the same, plus what your customers already come to you for |
| Main risk | a strategy built on imagination | losing the customers you have |
| Ends with | 1 page and a launch plan with cheap tests | 1 page and a list of what to stop, start and keep |

It stops 4 times and does not go further until

1. there is evidence with links, and every guess is marked as a guess
2. you agree with the problem, written in 1 paragraph
3. the option holds the 5 main tests, a sacrifice included
4. a stranger can read the page and does not ask "what does that mean?"

You can tell it to skip a stop. It will say in 1 line what you risk, and do it.

## What it does not do

- It does not write ads, posts or landing pages. That comes after.
- It does not know your market better than you. It reads what is public, so your own calls with customers beat it every time.
- It works as well as the model behind it. Open the links it gives you.

## What is inside

```
plugin/skills/strategy-copilot
├── SKILL.md        how it works and when it stops
├── workflows/      before launch, and for a company with customers
├── references/     research, diagnosis, options, 19 tests, interviews, defence, brand
├── templates/      research notes, audit, the page, the plan
└── SOURCES.md      whose ideas these are
```

It is plain text. Open [`tests.md`](plugin/skills/strategy-copilot/references/tests.md) and use it without any AI.

The page is in [`src`](src), React, TypeScript and Vite. The rules that cross out the words are in [`src/check.ts`](src/check.ts), with [tests](src/check.test.ts). There is no AI on the page and nothing you write leaves the browser.

```bash
npm install
npm run dev
npm test
```

## Whose method it is

Not mine. The base is *No Bullsh\*t Strategy* by Alex M H Smith. Around it are Richard Rumelt, A.G. Lafley and Roger Martin, April Dunford, Hamilton Helmer, W. Chan Kim and Renée Mauborgne, Bob Moesta, Rob Fitzpatrick, Maja Voje, Geoffrey Moore, Simon Wardley, Byron Sharp and Jenni Romaniuk. [SOURCES.md](plugin/skills/strategy-copilot/SOURCES.md) says what I took from each.

The skill retells the ideas in its own words. The authors did not take part in it and did not approve it. Buy the books.

## Who made it

[Nick Vvedenskyi](https://nickvvedenskyi.com). I do marketing for young tech companies and made this skill for my own work. The order of the steps and the stops are mine, the text and the code are written together with Claude. The type is [Geologica](https://github.com/googlefonts/geologica), under the Open Font License.

[MIT](LICENSE)
