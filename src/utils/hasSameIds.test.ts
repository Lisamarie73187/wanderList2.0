import { describe, expect, it } from 'vitest';
import { hasSameIds } from './hasSameIds.ts';

describe('hasSameIds', () => {
  it('matches the same ids in a different order', () => {
    expect(hasSameIds(['a', 'b', 'c'], ['c', 'a', 'b'])).toBe(true);
  });

  it.each([
    [['a', 'b'], ['a']],
    [
      ['a', 'b'],
      ['a', 'b', 'c'],
    ],
    [
      ['a', 'b'],
      ['a', 'c'],
    ],
    [
      ['a', 'b'],
      ['a', 'a'],
    ],
  ])('does not match %j and %j', (currentIds, orderedIds) => {
    expect(hasSameIds(currentIds, orderedIds)).toBe(false);
  });
});
