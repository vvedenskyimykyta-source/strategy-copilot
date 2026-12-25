/** The rules behind the page. Words only, no AI: it can tell that a sentence is empty, it cannot tell that a strategy is right. */

const EMPTY = [
  'good', 'great', 'better', 'best', 'excellent', 'excellence', 'exceptional', 'amazing', 'awesome', 'perfect', 'outstanding', 'superior', 'ultimate', 'incredible',
  'leading', 'leader', 'leaders', 'premium', 'top', 'top-tier', 'top-notch', 'world-class', 'best-in-class', 'first-class', 'market-leading', 'award-winning', 'number one',
  'innovative', 'innovation', 'innovations', 'cutting-edge', 'state-of-the-art', 'next-generation', 'next-gen', 'modern', 'revolutionary', 'disruptive', 'futuristic', 'advanced', 'smart', 'intelligent',
  'ai-powered', 'ai-driven', 'ai-native', 'ai-first', 'data-driven', 'powered by ai',
  'high-quality', 'quality', 'reliable', 'trusted', 'professional', 'expert', 'experts', 'expertise', 'proven', 'passionate', 'dedicated', 'committed',
  'seamless', 'seamlessly', 'powerful', 'robust', 'scalable', 'flexible', 'easy', 'easily', 'simple', 'simply', 'effortless', 'effortlessly', 'intuitive', 'user-friendly', 'fast', 'faster', 'quick', 'quickly', 'efficient', 'efficiently', 'effective', 'affordable',
  'unique', 'one-of-a-kind', 'unparalleled', 'unmatched', 'unrivaled', 'comprehensive', 'holistic', 'end-to-end', 'all-in-one', 'one-stop', '360-degree', 'full-service', 'full-cycle', 'turnkey',
  'customer-centric', 'customer-first', 'client-centric', 'customer-focused', 'tailored', 'personalized', 'personalised', 'bespoke', 'customized',
  'solution', 'solutions', 'synergy', 'synergies', 'value-added', 'added value', 'strategic', 'results-driven', 'impactful', 'meaningful', 'sustainable', 'dynamic',
  'empower', 'empowers', 'empowering', 'elevate', 'elevates', 'unlock', 'unlocks', 'unlocking', 'transform', 'transforms', 'transforming', 'revolutionize', 'revolutionizes', 'supercharge', 'delight', 'delights', 'streamline', 'streamlines', 'optimize', 'optimizes', 'leverage', 'leverages', 'leveraging', 'maximize', 'boost', 'boosts',
  'really', 'very', 'truly', 'highly',
  'full potential', 'your vision to life', 'your ideas to life', 'next level', 'peace of mind', 'on time and on budget', 'one-stop shop', 'happy customers', 'happy clients', 'your success is our success',
];

// Real words, but they do not tell this company from the next one.
const PLAIN = new Set(('a an the and or but of for to in on at by with from as is are was be been it its this that these those we our us you your they their i my who which what when so not no can will do does have has more all every any each new also than into through ' +
  'company companies business businesses brand brands provider providers provide provides offer offers offering service services product products platform platforms tool tools software app agency startup team teams people client clients customer customers user users industry market markets ' +
  'help helps helping make makes making give gives deliver delivers delivering create creates creating build builds need needs world today future goal goals success experience experiences way ways things work works working everyone everybody anyone worldwide global ai').split(' '));

// In the line and in "how" the name of the trade is not a difference. In "what will change" the same words can carry the answer.
const TRADE = new Set(('startups agencies apps seo ppc smm email social media website websites web site sites mobile online digital internet marketing sales design development consulting technology technologies tech technical data analytics insights automation creativity creative ideas idea ' +
  'partner partners partnership transformation growth grow grows growing drive drives driving succeed successful achieve turn turns turning combine combines assistant save saves saving manage manages managing care cares about like love family hard details ' +
  'experienced years year small medium big large size any kind range wide variety price prices delivery results result value values support approach use uses using easiest fastest cheapest different because them him her').split(' '));

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[- ]/g, '[-\\s]');
const emptyRe = () => new RegExp(`(?<![\\p{L}\\p{N}]|\\bon )(?:${[...EMPTY].sort((a, b) => b.length - a.length).map(esc).join('|')})(?![\\p{L}\\p{N}])`, 'giu');

export type Piece = { text: string; empty: boolean };

/** Splits the sentence into pieces, the empty words marked. Joined back together they give the same sentence. */
export function split(text: string): Piece[] {
  const out: Piece[] = [];
  let at = 0;
  for (const m of text.matchAll(emptyRe())) {
    if (m.index > at) out.push({ text: text.slice(at, m.index), empty: false });
    out.push({ text: m[0], empty: true });
    at = m.index + m[0].length;
  }
  if (at < text.length) out.push({ text: text.slice(at), empty: false });
  return out;
}

const words = (s: string): string[] => s.toLowerCase().match(/[\p{L}\p{N}€$%][\p{L}\p{N}'’€$%-]*/gu) ?? [];

/** Words that still say something after the empty ones are gone. */
export const solid = (text: string, plain: (w: string) => boolean = (w) => PLAIN.has(w)) => words(split(text).filter((p) => !p.empty).map((p) => p.text).join(' ')).filter((w) => !plain(w));
const own = (text: string) => solid(text, (w) => PLAIN.has(w) || TRADE.has(w));

// "We help shops grow repeat orders by 20%" is a promise to a customer, not a goal of the company.
const FOR_THEM = /\b(help|helps|helping|your|their|yours)\b/i;
const GOAL = /\b(double|triple|grow|increase|reach|hit|achieve|become|be)\b[^.]*(\brevenue\b|\bsales\b|\bprofit\b|\bmarket share\b|\bnumber (one|1)\b|\b#1\b|\bleader\b|\d+\s?%|[$€£]\s?\d|\bby 20\d\d\b)/i;
const NOBODY = /^\W*(nobody|no one|no-one|none|nothing|everyone|everybody|anyone|n\/?a|we (serve|work with|are for) (everyone|everybody|anyone|all)|i do not know|i don['’]t know|(i am |i['’]m )?not sure|no idea|idk)\b/i;
const MAKEUP = /\b(website|site|landing|logo|slogan|tagline|rebrand\w*|branding|messag\w*|campaign\w*|ads?|advertis\w*|posts?|posting|content|social media|deck|presentation)\b/i;

export type State = 'empty' | 'no' | 'yes';
export type Verdict = { state: State; say: string };

const wait: Verdict = { state: 'empty', say: '' };

export function checkLine(text: string): Verdict {
  if (!text.trim()) return wait;
  const gone = split(text).filter((p) => p.empty).length;
  if (GOAL.test(text) && !FOR_THEM.test(text)) return { state: 'no', say: 'This is a goal. It says what you want to get. It does not say what a customer gets from you and nobody else.' };
  const left = own(text).length;
  if (left < 3) return { state: 'no', say: gone ? 'Now put your competitor’s name in front of what is left. It is still true.' : 'No big words, but this is what you do, and other companies do it too. What do people get only from you?' };
  if (gone > 2) return { state: 'yes', say: 'There is a thought under the big words. Keep the thought.' };
  return { state: 'yes', say: gone ? 'It still says something without them. So let them go.' : 'Nothing to cross out. Now say it with your competitor’s name in front. I can not check that, and you can.' };
}

export type Choice = '' | 'yes' | 'no';
export function checkOpposite(choice: Choice): Verdict {
  if (!choice) return wait;
  return choice === 'yes'
    ? { state: 'yes', say: 'So there are 2 roads and you took 1. That is a choice.' }
    : { state: 'no', say: 'Then it is not a choice. No company promises bad service and high prices on purpose, so promising the reverse says nothing.' };
}

export function checkHow(text: string): Verdict {
  if (!text.trim()) return wait;
  const left = own(text).length;
  if (left < 3) return { state: 'no', say: split(text).some((p) => p.empty) ? 'This is still a hope with an adjective. Which thing do you do, with your hands?' : 'Too short to check. Name the thing you do that others do not.' };
  return /\d/.test(text)
    ? { state: 'yes', say: 'There is a number, so anybody can come and check it. Good.' }
    : { state: 'yes', say: 'Somebody could copy this from your answer and do it. That is what “how” means.' };
}

export function checkChange(text: string): Verdict {
  if (!text.trim()) return wait;
  if (NOBODY.test(text)) return { state: 'no', say: 'Then the strategy is a paragraph in a file. The business stays the same.' };
  if (MAKEUP.test(text) && solid(text.replace(new RegExp(MAKEUP.source, 'gi'), '')).length < 4) return { state: 'no', say: 'New words about the same business. What will the business itself do differently?' };
  // "no office any more" is short and visible, "higher revenue" is short and is not
  const stops = /\b(no|not|never|stop|stops|close|closes|without)\b/i.test(text) && !/\bchang/i.test(text);
  if (solid(text).length < (stops ? 1 : 3)) return { state: 'no', say: 'A stranger would not see that. What can they point at?' };
  return { state: 'yes', say: 'A stranger can see it from the street. Good.' };
}

// Here "agencies" is a good answer, so only the words that name nobody are left out.
const WHO = new Set(('a an the and or but of for to in on at by with from as is are be it that those these who which we us our you your they their i my so not no do does will all every any ' +
  'people person company companies business businesses customer customers client clients user users buyer buyers competitor competitors other others some someone somebody many few most bad wrong want need').split(' '));
const INSULT = /\b(not|never|cannot|don['’]t|can['’]t)\s+(understand|get it|appreciate|value|care)\b|\b(stupid|idiots?|cheapskates?)\b/i;
const NO_MONEY = /\b(without|no|not have|not enough|don['’]t have)\s+(any\s+|the\s+|enough\s+)?(money|budget)\b|\b(cannot|can not|can['’]t)\s+(afford|pay)\b/i;

export function checkLoss(text: string): Verdict {
  if (!text.trim()) return wait;
  if (NOBODY.test(text)) return { state: 'no', say: 'If nobody leaves, you did not choose anything yet. Who is too expensive, too slow or too different for you?' };
  if (INSULT.test(text)) return { state: 'no', say: 'This is a person you are angry at. Who is smart, has the money and still goes to somebody else?' };
  if (NO_MONEY.test(text)) return { state: 'no', say: 'They would not buy from anybody, so you give up nothing. Who has the money and still goes to somebody else?' };
  if (words(text).every((w) => WHO.has(w))) return { state: 'no', say: 'Be more exact. What does this person want that you will refuse?' };
  return { state: 'yes', say: 'It hurts a little. It should.' };
}

export type Answers = { line: string; opposite: string; choice: Choice; how: string; change: string; loss: string };
export const NONE: Answers = { line: '', opposite: '', choice: '', how: '', change: '', loss: '' };

export const TESTS = [
  { key: 'line', name: 'It says something without the big words' },
  { key: 'opposite', name: 'A normal company could choose the opposite' },
  { key: 'how', name: 'There is a real “how”' },
  { key: 'change', name: 'A stranger will see the change' },
  { key: 'loss', name: 'Somebody will not buy' },
] as const;

export const check = (a: Answers): Verdict[] => [checkLine(a.line), checkOpposite(a.choice), checkHow(a.how), checkChange(a.change), checkLoss(a.loss)];

/** Text for Claude or any other AI chat. Works without the skill too, only with less research. */
export function prompt(a: Answers): string {
  const v = check(a);
  const mark = { yes: 'holds', no: 'does not hold', empty: 'no answer yet' };
  const row = (q: string, t: string) => `- ${q}: ${t.trim() || 'no answer yet'}`;
  return `Help me with the strategy of my company. Use the strategy-copilot skill if you have it.

My line: "${a.line.trim()}"
${row('The opposite of it', a.opposite)}${a.choice ? ` (a normal company ${a.choice === 'yes' ? 'could' : 'would never'} choose it)` : ''}
${row('How we do it', a.how)}
${row('What a stranger will see change in 6 months', a.change)}
${row('Who will not buy because of it', a.loss)}

A simple word check on strategy.nickvvedenskyi.com says:
${TESTS.map((t, i) => `- ${t.name}: ${mark[v[i].state]}`).join('\n')}

How to work with me:
1. First ask if I am before launch or already have paying customers, if it is not clear.
2. Research the market yourself, with links. Ask me only what you cannot find.
3. Show what everybody in the market promises, and what people buy instead of all of us, doing nothing included.
4. Give me 3 different options. For each say what I give up and who I lose.
5. Argue with me. Do not accept "better" as an answer, and do not invent numbers or quotes.
6. End with 1 page: background, argument, 1 sentence ("We are the only ___ that ___ for ___"), what we give up, how we deliver it.`;
}

export const USUAL: Answers = {
  line: 'We are a leading provider of innovative, high-quality solutions for modern teams.',
  opposite: 'We are a weak provider of old, bad solutions.',
  choice: 'no',
  how: 'With a passionate team of experts and a customer-centric approach.',
  change: 'A new website and more posts on LinkedIn.',
  loss: 'Nobody, we work with everyone.',
};

export const BIKES: Answers = {
  line: 'We are the only bike shop in town that repairs your bike while you drink a coffee, for people who ride to work.',
  opposite: 'We sell new bikes and repair the old ones when we have time.',
  choice: 'yes',
  how: '2 mechanics, 8 repairs on the menu, all parts for them on the shelf. 40 minutes or you do not pay.',
  change: 'No new bikes in the window. A clock above the door with the waiting time. Open from 7 in the morning.',
  loss: 'People who want a new bike, and people with a rare racing bike. We give them the address of the shop next door.',
};
