import { describe, expect, it } from 'vitest';
import { BIKES, NONE, USUAL, check, checkChange, checkHow, checkLine, checkLoss, prompt, solid, split } from './check';

const gone = (s: string) => split(s).filter((p) => p.empty).map((p) => p.text.toLowerCase());

describe('empty words', () => {
  it('finds them and keeps the sentence whole', () => {
    expect(gone(USUAL.line)).toEqual(['leading', 'innovative', 'high-quality', 'solutions', 'modern']);
    expect(split(USUAL.line).map((p) => p.text).join('')).toBe(USUAL.line);
  });
  it('reads "world class" and "World-Class" the same way', () => {
    expect(gone('World-Class coffee')).toEqual(['world-class']);
    expect(gone('a world class coffee')).toEqual(['world class']);
  });
  it('does not touch words that only contain an empty one', () => {
    expect(gone('Breakfast for goodness, a stop on top of the topmost laptop, 360 customers')).toEqual([]);
  });
  it('leaves nothing solid in the usual line', () => expect(solid(USUAL.line)).toEqual([]));
  it('survives an empty line and other alphabets', () => {
    expect(split('')).toEqual([]);
    expect(solid('Ремонтуємо велосипеди за 40 хвилин').length).toBe(5);
  });
});

describe('checks', () => {
  it('the usual example fails everything, the bike shop holds', () => {
    expect(check(USUAL).map((v) => v.state)).toEqual(['no', 'no', 'no', 'no', 'no']);
    expect(check(BIKES).map((v) => v.state)).toEqual(['yes', 'yes', 'yes', 'yes', 'yes']);
  });
  it('says nothing before an answer', () => expect(check(NONE).every((v) => v.state === 'empty' && !v.say)).toBe(true));
  it('knows a goal from a strategy', () => {
    expect(checkLine('Double our revenue in Spain by 2028').say).toMatch(/goal/);
    expect(checkLine('Become the number 1 dental clinic in Madrid').say).toMatch(/goal/);
    expect(checkLine('We are the only dentist in Madrid open at night').state).toBe('yes');
  });
  it('does not praise a line that only names the trade', () => {
    for (const s of ['Marketing agency for startups and small companies.', 'We build websites and mobile apps for companies of any size.', 'Digital marketing agency with 10 years of experience.', 'Turning ideas into digital products.',
      'We combine creativity, technology and data to drive growth.', 'AI assistant that saves your team time.', 'Best prices, wide range, fast delivery.', 'We care about our clients like family.', 'Your trusted partner in digital transformation.']) expect([s, checkLine(s).state]).toEqual([s, 'no']);
  });
  it('lets a line with a real choice in it pass', () => {
    for (const s of ['We call the customers who left you and tell you why, in 2 weeks.', 'Unlimited graphic design for a flat monthly fee, no contracts.', 'We deliver groceries in 10 minutes, or they are free.', 'I talk to your customers before I touch a channel.',
      'Low fares, no food, no assigned seats, only short flights.', 'We sell simple furniture you assemble yourself, so it costs half.', 'We help Shopify shops grow repeat orders by 20% by calling the customers who left.']) expect([s, checkLine(s).state]).toEqual([s, 'yes']);
  });
  it('does not call "be" in a normal promise a goal', () => expect(checkLine('Your parcel will be on the ship tonight or we burn the invoice').state).toBe('yes'));
  it('does not accept a hope as "how"', () => {
    expect(checkHow('By being the best').state).toBe('no');
    expect(checkHow('We work hard and care about the details').state).toBe('no');
    expect(checkHow('Our dentists live above the clinic').state).toBe('yes');
    expect(checkHow('Every repair has a checklist and a photo').state).toBe('yes');
    expect(checkHow('We listen to our clients and adapt to their needs').state).toBe('no');
  });
  it('does not accept makeup as a change, but accepts a real one that mentions a site', () => {
    expect(checkChange('New logo and a rebranding campaign').state).toBe('no');
    expect(checkChange('We will not have an office any more').state).toBe('yes');
    expect(checkChange('More clients and higher revenue').state).toBe('no');
    expect(checkChange('The website shows the price, the waiting time and the name of the doctor').state).toBe('yes');
  });
  it('wants somebody to leave', () => {
    expect(checkLoss('No one').state).toBe('no');
    expect(checkLoss('Everybody is welcome').state).toBe('no');
    expect(checkLoss('Hotels that need 500 towels a day').state).toBe('yes');
    expect(checkLoss('Big agencies').state).toBe('yes');
    expect(checkLoss('Bad clients').state).toBe('no');
    expect(checkLoss('People who do not understand quality').say).toMatch(/angry/);
    expect(checkLoss('People without money').say).toMatch(/give up nothing/);
  });
});

describe('request for Claude', () => {
  it('carries the answers and what did not hold', () => {
    const p = prompt({ ...BIKES, loss: '' });
    expect(p).toContain(BIKES.line);
    expect(p).toContain('Who will not buy because of it: no answer yet');
    expect(p).toContain('Somebody will not buy: no answer yet');
  });
});
