import { describe, expect, it } from 'vitest';
import { formatPlanTime } from './formatPlanTime.ts';

describe('formatPlanTime', () => {
  it.each([
    ['09:30', 'around 9:30 am'],
    ['09:00', 'around 9 am'],
    ['00:15', 'around 12:15 am'],
    ['12:00', 'around 12 pm'],
    ['14:05', 'around 2:05 pm'],
    ['23:45', 'around 11:45 pm'],
  ])('reads %s as %s', (time, label) => {
    expect(formatPlanTime(time)).toBe(label);
  });

  it('returns null for a time it cannot read', () => {
    expect(formatPlanTime('9:30')).toBeNull();
  });
});
