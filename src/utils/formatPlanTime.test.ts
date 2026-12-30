import { describe, expect, it } from 'vitest';
import { formatPlanTime } from './formatPlanTime.ts';

describe('formatPlanTime', () => {
  it.each([
    ['09:30', '9:30 AM'],
    ['09:00', '9 AM'],
    ['00:15', '12:15 AM'],
    ['12:00', '12 PM'],
    ['14:05', '2:05 PM'],
    ['23:45', '11:45 PM'],
  ])('reads %s as %s', (time, label) => {
    expect(formatPlanTime(time)).toBe(label);
  });

  it('returns null for a time it cannot read', () => {
    expect(formatPlanTime('9:30')).toBeNull();
  });
});
