import { describe, expect, it } from 'vitest';
import { getSecondsUntilUtcMidnight } from './getSecondsUntilUtcMidnight.ts';

describe('getSecondsUntilUtcMidnight', () => {
  it('counts the seconds left in the UTC day', () => {
    expect(getSecondsUntilUtcMidnight(new Date('2026-12-28T23:00:00Z'))).toBe(
      3600,
    );
  });

  it('gives a whole day at midnight', () => {
    expect(getSecondsUntilUtcMidnight(new Date('2026-12-28T00:00:00Z'))).toBe(
      86_400,
    );
  });

  it('rounds part of a second up', () => {
    expect(
      getSecondsUntilUtcMidnight(new Date('2026-12-28T23:59:59.500Z')),
    ).toBe(1);
  });

  it('rolls over into the next month and year', () => {
    expect(getSecondsUntilUtcMidnight(new Date('2026-12-31T23:59:00Z'))).toBe(
      60,
    );
  });
});
