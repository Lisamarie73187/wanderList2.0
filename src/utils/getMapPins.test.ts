import { describe, expect, it } from 'vitest';
import { createPlace } from '../test/createPlace.ts';
import { getMapPins } from './getMapPins.ts';
import { groupPlacesByDay } from './groupPlacesByDay.ts';

describe('getMapPins', () => {
  it('returns no pins when there are no days', () => {
    expect(getMapPins([])).toEqual([]);
  });

  it('gives each place the number, day and color of its card', () => {
    const days = groupPlacesByDay([
      createPlace('a', 1, 0),
      createPlace('b', 1, 1),
      createPlace('c', 2, 0),
    ]);

    expect(
      getMapPins(days).map(({ id, day, number, colorIndex }) => ({
        id,
        day,
        number,
        colorIndex,
      })),
    ).toEqual([
      { id: 'a', day: 1, number: 1, colorIndex: 0 },
      { id: 'b', day: 1, number: 2, colorIndex: 0 },
      { id: 'c', day: 2, number: 1, colorIndex: 1 },
    ]);
  });

  it('places each pin at the longitude and latitude of its place', () => {
    const place = { ...createPlace('a', 1, 0), lng: -123.1, lat: 45.2 };

    expect(getMapPins(groupPlacesByDay([place]))).toEqual([
      {
        id: 'a',
        day: 1,
        number: 1,
        colorIndex: 0,
        name: 'a',
        lng: -123.1,
        lat: 45.2,
      },
    ]);
  });

  it('skips places without usable coordinates', () => {
    const missing = { ...createPlace('bad', 1, 1), lat: Number.NaN };
    const days = groupPlacesByDay([createPlace('ok', 1, 0), missing]);

    expect(getMapPins(days).map(({ id }) => id)).toEqual(['ok']);
  });
});
