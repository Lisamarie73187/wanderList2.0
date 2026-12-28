import { describe, expect, it } from 'vitest';
import { getDayWindows } from './getDayWindows.ts';

const hours =
  'Monday: 9:00 AM – 5:00 PM | Tuesday: 11:00 AM – 2:00 PM, 5:00 – 9:00 PM | Wednesday: Closed | Thursday: Open 24 hours | Friday: Hours vary';

describe('getDayWindows', () => {
  it('picks the line for the weekday', () => {
    expect(getDayWindows(hours, 'Monday')).toEqual([{ start: 540, end: 1020 }]);
  });

  it('reads a day with two shifts', () => {
    expect(getDayWindows(hours, 'Tuesday')).toEqual([
      { start: 660, end: 840 },
      { start: 1020, end: 1260 },
    ]);
  });

  it('reads closed and open all day', () => {
    expect(getDayWindows(hours, 'Wednesday')).toEqual([]);
    expect(getDayWindows(hours, 'Thursday')).toEqual([{ start: 0, end: 1440 }]);
  });

  it('returns null for a day it cannot read', () => {
    expect(getDayWindows(hours, 'Friday')).toBeNull();
  });

  it('returns null when the weekday has no line', () => {
    expect(getDayWindows(hours, 'Saturday')).toBeNull();
  });

  it('returns null when there is no weekday, as with no start date', () => {
    expect(getDayWindows(hours, '')).toBeNull();
  });

  it('returns null when the hours are not a weekly schedule', () => {
    expect(getDayWindows('Open daily from sunrise', 'Monday')).toBeNull();
    expect(getDayWindows('', 'Monday')).toBeNull();
  });
});
