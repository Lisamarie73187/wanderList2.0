import { describe, expect, it } from 'vitest';
import { isSameArea } from './isSameArea.ts';

const AREA = { north: 33.121, south: 32.5, east: -116.905, west: -117.401 };

describe('isSameArea', () => {
  it('treats a tiny nudge as the same area', () => {
    expect(isSameArea(AREA, { ...AREA, north: 33.124, west: -117.404 })).toBe(
      true,
    );
  });

  it('treats a real pan or zoom as a different area', () => {
    expect(isSameArea(AREA, { ...AREA, east: -116.5, west: -117.0 })).toBe(
      false,
    );
    expect(isSameArea(AREA, { ...AREA, north: 33.5 })).toBe(false);
  });
});
