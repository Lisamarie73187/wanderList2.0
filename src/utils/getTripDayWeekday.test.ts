import { describe, expect, it } from 'vitest';
import { getTripDayWeekday } from './getTripDayWeekday.ts';

describe('getTripDayWeekday', () => {
  it('returns the weekday of the start date for day 1', () => {
    expect(getTripDayWeekday('2026-12-12', 1)).toBe('Saturday');
  });

  it('counts forward from the start date', () => {
    expect(getTripDayWeekday('2026-12-12', 2)).toBe('Sunday');
    expect(getTripDayWeekday('2026-12-12', 3)).toBe('Monday');
    expect(getTripDayWeekday('2026-12-12', 8)).toBe('Saturday');
  });

  it('returns an empty string when the trip has no start date', () => {
    expect(getTripDayWeekday('', 1)).toBe('');
  });
});
