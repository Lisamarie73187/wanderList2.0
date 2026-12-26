import { describe, expect, it } from 'vitest';
import { isSameArea } from './isSameArea.ts';

const AREA = { north: 33.2, south: 32.5, east: -116.9, west: -117.5 };

describe('isSameArea', () => {
  it('matches identical areas', () => {
    expect(isSameArea(AREA, { ...AREA })).toBe(true);
  });

  it('tells apart areas that differ on any edge', () => {
    expect(isSameArea(AREA, { ...AREA, north: 33.3 })).toBe(false);
    expect(isSameArea(AREA, { ...AREA, south: 32.4 })).toBe(false);
    expect(isSameArea(AREA, { ...AREA, east: -116.8 })).toBe(false);
    expect(isSameArea(AREA, { ...AREA, west: -117.6 })).toBe(false);
  });
});
