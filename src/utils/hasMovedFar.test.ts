import { describe, expect, it } from 'vitest';
import { hasMovedFar } from './hasMovedFar.ts';

const searched = { north: 10, south: 0, east: 10, west: 0 };
const panRight = (by: number) => ({
  north: 10,
  south: 0,
  east: 10 + by,
  west: by,
});

describe('hasMovedFar', () => {
  it('keeps a small pan in the same search', () => {
    expect(hasMovedFar(searched, panRight(3))).toBe(false);
  });

  it('counts exactly 60% still searched as a small move', () => {
    expect(hasMovedFar(searched, panRight(4))).toBe(false);
  });

  it('counts less than 60% still searched as a big move', () => {
    expect(hasMovedFar(searched, panRight(5))).toBe(true);
  });
});
