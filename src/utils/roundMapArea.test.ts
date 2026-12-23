import { describe, expect, it } from 'vitest';
import { roundMapArea } from './roundMapArea.ts';

describe('roundMapArea', () => {
  it('rounds each edge to two decimals', () => {
    expect(
      roundMapArea({
        north: 33.12449,
        south: 32.5051,
        east: -116.9049,
        west: -117.4351,
      }),
    ).toEqual({ north: 33.12, south: 32.51, east: -116.9, west: -117.44 });
  });

  it('gives nearby views the same result', () => {
    const first = roundMapArea({
      north: 33.121,
      south: 32.5,
      east: -116.9,
      west: -117.4,
    });
    const second = roundMapArea({
      north: 33.124,
      south: 32.501,
      east: -116.899,
      west: -117.401,
    });

    expect(first).toEqual(second);
  });
});
