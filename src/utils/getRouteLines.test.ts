import { describe, expect, it } from 'vitest';
import { createPlace } from '../test/createPlace.ts';
import { getRouteFeatures } from './getRouteFeatures.ts';
import { getRouteLines } from './getRouteLines.ts';
import { groupPlacesByDay } from './groupPlacesByDay.ts';

const at = (
  id: string,
  day: number,
  order: number,
  lat: number,
  lng: number,
) => ({ ...createPlace(id, day, order), lat, lng });

describe('getRouteLines', () => {
  it('makes one line per day, in order', () => {
    const days = groupPlacesByDay([
      at('b', 1, 1, 2, 20),
      at('a', 1, 0, 1, 10),
      at('c', 1, 2, 3, 30),
    ]);

    expect(getRouteLines(days)).toEqual([
      {
        day: 1,
        colorIndex: 0,
        coordinates: [
          { lat: 1, lng: 10 },
          { lat: 2, lng: 20 },
          { lat: 3, lng: 30 },
        ],
      },
    ]);
  });

  it('starts each day at the last place of the day before', () => {
    const days = groupPlacesByDay([
      at('a', 1, 0, 1, 10),
      at('b', 1, 1, 2, 20),
      at('c', 2, 0, 3, 30),
      at('d', 2, 1, 4, 40),
    ]);
    const lines = getRouteLines(days);

    expect(lines).toHaveLength(2);
    expect(lines[0].coordinates).toHaveLength(2);
    expect(lines[1].coordinates).toEqual([
      { lat: 2, lng: 20 },
      { lat: 3, lng: 30 },
      { lat: 4, lng: 40 },
    ]);
  });

  it('draws a line to a new day that has only one place', () => {
    const days = groupPlacesByDay([
      at('a', 1, 0, 1, 10),
      at('b', 1, 1, 2, 20),
      at('c', 2, 0, 3, 30),
    ]);
    const lines = getRouteLines(days);

    expect(lines[1]).toEqual({
      day: 2,
      colorIndex: 1,
      coordinates: [
        { lat: 2, lng: 20 },
        { lat: 3, lng: 30 },
      ],
    });
  });

  it('gives a day with one place no line', () => {
    expect(getRouteLines(groupPlacesByDay([at('a', 1, 0, 1, 10)]))).toEqual([]);
  });

  it('gives a trip with no places no lines', () => {
    expect(getRouteLines([])).toEqual([]);
  });

  it('skips places without usable coordinates', () => {
    const days = groupPlacesByDay([
      at('a', 1, 0, 1, 10),
      at('b', 1, 1, Number.NaN, 20),
    ]);

    expect(getRouteLines(days)).toEqual([]);
  });
});

describe('getRouteFeatures', () => {
  it('turns routes into colored line features', () => {
    const coordinates: [number, number][] = [
      [1, 2],
      [3, 4],
    ];
    const collection = getRouteFeatures(
      [{ day: 2, colorIndex: 3, coordinates }],
      (colorIndex) => `color-${colorIndex}`,
    );

    expect(collection.features).toEqual([
      {
        type: 'Feature',
        properties: { day: 2, color: 'color-3' },
        geometry: { type: 'LineString', coordinates },
      },
    ]);
  });
});
