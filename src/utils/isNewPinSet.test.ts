import { describe, expect, it } from 'vitest';
import { isNewPinSet } from './isNewPinSet.ts';

describe('isNewPinSet', () => {
  it('is new the first time pins appear', () => {
    expect(isNewPinSet(new Set(), ['a', 'b'])).toBe(true);
  });

  it('is not new when a place is added to the same pins', () => {
    expect(isNewPinSet(new Set(['a', 'b']), ['a', 'b', 'c'])).toBe(false);
  });

  it('is new when none of the pins were there before, as with another trip', () => {
    expect(isNewPinSet(new Set(['a', 'b']), ['x', 'y'])).toBe(true);
  });

  it('is not new when there are no pins', () => {
    expect(isNewPinSet(new Set(['a']), [])).toBe(false);
  });
});
