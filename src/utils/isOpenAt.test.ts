import { describe, expect, it } from 'vitest';
import { isOpenAt } from './isOpenAt.ts';

const lunchAndDinner = [
  { start: 660, end: 840 },
  { start: 1020, end: 1260 },
];

describe('isOpenAt', () => {
  it('is open inside a window', () => {
    expect(isOpenAt(lunchAndDinner, 750)).toBe('open');
    expect(isOpenAt(lunchAndDinner, 1100)).toBe('open');
  });

  it('is closed between windows and outside them', () => {
    expect(isOpenAt(lunchAndDinner, 900)).toBe('closed');
    expect(isOpenAt(lunchAndDinner, 300)).toBe('closed');
    expect(isOpenAt(lunchAndDinner, 1300)).toBe('closed');
  });

  it('is open at the opening minute and closed at the closing minute', () => {
    expect(isOpenAt(lunchAndDinner, 660)).toBe('open');
    expect(isOpenAt(lunchAndDinner, 840)).toBe('closed');
  });

  it('is closed all day when there are no windows', () => {
    expect(isOpenAt([], 750)).toBe('closed');
  });

  it('is open at any time when open all day', () => {
    expect(isOpenAt([{ start: 0, end: 1440 }], 0)).toBe('open');
    expect(isOpenAt([{ start: 0, end: 1440 }], 1439)).toBe('open');
  });

  it('is unknown when the hours could not be read', () => {
    expect(isOpenAt(null, 750)).toBe('unknown');
  });
});
