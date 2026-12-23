import { describe, expect, it } from 'vitest';
import { getBoundsArea } from './getBoundsArea.ts';

describe('getBoundsArea', () => {
  it('reads the four edges from the bounds', () => {
    const bounds = {
      getNorth: () => 33.1,
      getSouth: () => 32.5,
      getEast: () => -116.9,
      getWest: () => -117.4,
    };

    expect(getBoundsArea(bounds)).toEqual({
      north: 33.1,
      south: 32.5,
      east: -116.9,
      west: -117.4,
    });
  });
});
