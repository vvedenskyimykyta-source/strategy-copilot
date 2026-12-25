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
  it('does not call "be" in a normal promise a goal', () => expect(checkLine('Your parcel will be on the ship tonight or we burn the invoice').state).toBe('yes'));
  it('does not accept a hope as "how"', () => {
    expect(checkHow('By being the best').state).toBe('no');
    expect(checkHow('Our dentists live above the clinic').state).toBe('yes');
  });
  it('does not accept makeup as a change, but accepts a real one that mentions a site', () => {
    expect(checkChange('New logo and a rebranding campaign').state).toBe('no');
    expect(checkChange('The website shows the price, the waiting time and the name of the doctor').state).toBe('yes');
  });
  it('wants somebody to leave', () => {
    expect(checkLoss('No one').state).toBe('no');
    expect(checkLoss('Everybody is welcome').state).toBe('no');
    expect(checkLoss('Hotels that need 500 towels a day').state).toBe('yes');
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
