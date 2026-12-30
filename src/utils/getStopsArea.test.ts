import { describe, expect, it } from 'vitest';
import { buildStop } from '../test/dayPlanFixtures.ts';
import { getStopsArea } from './getStopsArea.ts';

describe('getStopsArea', () => {
  it('covers every stop with a little room around them', () => {
    const area = getStopsArea([
      { ...buildStop('a', 'Trail'), lat: 45.2, lng: -123.1 },
      { ...buildStop('b', 'Market'), lat: 45.4, lng: -122.9 },
    ]);

    expect(area.north).toBeCloseTo(45.45);
    expect(area.south).toBeCloseTo(45.15);
    expect(area.east).toBeCloseTo(-122.85);
    expect(area.west).toBeCloseTo(-123.15);
  });
});
