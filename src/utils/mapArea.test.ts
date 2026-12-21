import { describe, expect, it } from 'vitest';
import { getAreaCenter, getAreaSizeMiles } from './mapArea.ts';

const SAN_DIEGO = { north: 32.85, south: 32.6, east: -117.0, west: -117.3 };

describe('getAreaCenter', () => {
  it('is the middle of the four edges', () => {
    const center = getAreaCenter(SAN_DIEGO);

    expect(center.lat).toBeCloseTo(32.725);
    expect(center.lng).toBeCloseTo(-117.15);
  });
});

describe('getAreaSizeMiles', () => {
  it('measures height at 69 miles a degree', () => {
    expect(getAreaSizeMiles(SAN_DIEGO).heightMiles).toBe(17);
  });

  it('makes width narrower than the same span at the equator', () => {
    const atEquator = getAreaSizeMiles({
      north: 1,
      south: -1,
      east: 1,
      west: -1,
    });
    const nearPole = getAreaSizeMiles({
      north: 61,
      south: 59,
      east: 1,
      west: -1,
    });

    expect(atEquator.widthMiles).toBe(138);
    expect(nearPole.widthMiles).toBeLessThan(atEquator.widthMiles);
  });

  it('never reports less than one mile', () => {
    const tiny = getAreaSizeMiles({
      north: 1.0001,
      south: 1,
      east: 1.0001,
      west: 1,
    });

    expect(tiny).toEqual({ widthMiles: 1, heightMiles: 1 });
  });
});
