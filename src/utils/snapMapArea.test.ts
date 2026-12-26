import { describe, expect, it } from 'vitest';
import { snapMapArea } from './snapMapArea.ts';

describe('snapMapArea', () => {
  it('grows each edge outward to the next hundredth of a degree on a small view', () => {
    expect(
      snapMapArea({
        north: 33.1201,
        south: 33.0801,
        east: -116.9049,
        west: -116.9451,
      }),
    ).toEqual({ north: 33.13, south: 33.08, east: -116.9, west: -116.95 });
  });

  it('leaves edges that are already on the grid alone', () => {
    const area = { north: 33.12, south: 33.08, east: -116.9, west: -116.94 };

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

  it('uses a bigger grid for a wider view', () => {
    expect(
      snapMapArea({ north: 34.1, south: 32.1, east: -116.1, west: -118.1 }),
    ).toEqual({ north: 34.5, south: 32, east: -116, west: -118.5 });
  });

  it('gives a slightly panned view the same result', () => {
    const first = snapMapArea({
      north: 34.1,
      south: 32.1,
      east: -116.1,
      west: -118.1,
    });
    const second = snapMapArea({
      north: 34.2,
      south: 32.2,
      east: -116.1,
      west: -118.1,
    });

    expect(first).toEqual(second);
  });

  it('never grows past one and a half times the view', () => {
    const view = { north: 34.07, south: 32.07, east: -116.13, west: -118.13 };
    const snapped = snapMapArea(view);

    expect(snapped.north - snapped.south).toBeLessThanOrEqual(3);
    expect(snapped.east - snapped.west).toBeLessThanOrEqual(3);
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
