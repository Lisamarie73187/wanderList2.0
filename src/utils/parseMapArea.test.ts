import { describe, expect, it } from 'vitest';
import { parseMapArea } from './parseMapArea.ts';

const SAN_DIEGO = { north: 32.85, south: 32.6, east: -117.0, west: -117.3 };

describe('parseMapArea', () => {
  it('accepts a normal city-sized view', () => {
    expect(parseMapArea(SAN_DIEGO)).toEqual(SAN_DIEGO);
  });

  it('keeps only the four edges', () => {
    expect(parseMapArea({ ...SAN_DIEGO, extra: 'ignored' })).toEqual(SAN_DIEGO);
  });

  it('rejects anything that is not an object of four numbers', () => {
    expect(parseMapArea(null)).toBeNull();
    expect(parseMapArea('area')).toBeNull();
    expect(parseMapArea({})).toBeNull();
    expect(parseMapArea({ ...SAN_DIEGO, north: '32.85' })).toBeNull();
    expect(parseMapArea({ ...SAN_DIEGO, west: null })).toBeNull();
    expect(parseMapArea({ ...SAN_DIEGO, east: Infinity })).toBeNull();
    expect(parseMapArea({ ...SAN_DIEGO, south: NaN })).toBeNull();
  });

  it('rejects edges outside the globe', () => {
    expect(parseMapArea({ ...SAN_DIEGO, north: 91 })).toBeNull();
    expect(parseMapArea({ ...SAN_DIEGO, west: -181 })).toBeNull();
  });

  it('rejects edges that are the wrong way round', () => {
    expect(parseMapArea({ ...SAN_DIEGO, north: 32, south: 33 })).toBeNull();
    expect(parseMapArea({ ...SAN_DIEGO, east: -118, west: -117 })).toBeNull();
  });

  it('rejects a view that is zoomed out too far', () => {
    expect(
      parseMapArea({ north: 45, south: 30, east: -100, west: -120 }),
    ).toBeNull();
  });

  it('accepts up to 500 miles and rejects anything bigger', () => {
    expect(
      parseMapArea({ north: 7.2, south: 0, east: 1, west: 0 }),
    ).not.toBeNull();
    expect(parseMapArea({ north: 7.3, south: 0, east: 1, west: 0 })).toBeNull();
  });
});
