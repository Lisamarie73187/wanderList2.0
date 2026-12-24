import { describe, expect, it } from 'vitest';
import { snapMapArea } from './snapMapArea.ts';

describe('snapMapArea', () => {
  it('grows each edge outward to the next hundredth of a degree', () => {
    expect(
      snapMapArea({
        north: 33.1201,
        south: 32.5051,
        east: -116.9049,
        west: -117.4351,
      }),
    ).toEqual({ north: 33.13, south: 32.5, east: -116.9, west: -117.44 });
  });

  it('leaves edges that are already on the grid alone', () => {
    const area = { north: 33.12, south: 32.6, east: -116.9, west: -117.4 };

    expect(snapMapArea(area)).toEqual(area);
  });

  it('never collapses a street-level view', () => {
    const { north, south, east, west } = snapMapArea({
      north: 32.7161,
      south: 32.7155,
      east: -117.1605,
      west: -117.1612,
    });

    expect(north).toBeGreaterThan(south);
    expect(east).toBeGreaterThan(west);
  });

  it('gives nearby views the same result', () => {
    const first = snapMapArea({
      north: 33.121,
      south: 32.5,
      east: -116.905,
      west: -117.401,
    });
    const second = snapMapArea({
      north: 33.124,
      south: 32.501,
      east: -116.901,
      west: -117.404,
    });

    expect(first).toEqual(second);
  });

  it('stays inside the world', () => {
    expect(
      snapMapArea({
        north: 89.999,
        south: -89.999,
        east: 179.999,
        west: -179.999,
      }),
    ).toEqual({ north: 90, south: -90, east: 180, west: -180 });
  });
});
