import { describe, expect, it } from 'vitest';
import { createPlace } from '../test/createPlace.ts';
import type { Place } from '../types/place.ts';
import { compactDays } from './compactDays.ts';
import { getChangedPlaces } from './getChangedPlaces.ts';
import { movePlace } from './movePlace.ts';

const getDayIds = (places: Place[], day: number) =>
  places
    .filter((place) => place.day === day)
    .toSorted((first, second) => first.order_index - second.order_index)
    .map((place) => place.id);

const places = [
  createPlace('a', 1, 0),
  createPlace('b', 1, 1),
  createPlace('c', 1, 2),
  createPlace('d', 2, 0),
  createPlace('e', 2, 1),
];

describe('movePlace', () => {
  it('moves a place up within its day', () => {
    const moved = movePlace(places, { placeId: 'b', toDay: 1, toIndex: 0 });

    expect(getDayIds(moved, 1)).toEqual(['b', 'a', 'c']);
    expect(getDayIds(moved, 2)).toEqual(['d', 'e']);
  });

  it('moves a place down within its day', () => {
    const moved = movePlace(places, { placeId: 'a', toDay: 1, toIndex: 2 });

    expect(getDayIds(moved, 1)).toEqual(['b', 'c', 'a']);
  });

  it('moves a place into another day at the drop position', () => {
    const moved = movePlace(places, { placeId: 'b', toDay: 2, toIndex: 1 });

    expect(getDayIds(moved, 1)).toEqual(['a', 'c']);
    expect(getDayIds(moved, 2)).toEqual(['d', 'b', 'e']);
    expect(moved.find((place) => place.id === 'b')?.day).toBe(2);
  });

  it('moves a place into a new day', () => {
    const moved = movePlace(places, { placeId: 'a', toDay: 3, toIndex: 0 });

    expect(getDayIds(moved, 3)).toEqual(['a']);
    expect(getDayIds(moved, 1)).toEqual(['b', 'c']);
  });

  it('keeps the places order_index values consecutive from 0', () => {
    const moved = movePlace(places, { placeId: 'a', toDay: 2, toIndex: 0 });

    expect(
      moved.filter((place) => place.day === 1).map((p) => p.order_index),
    ).toEqual(expect.arrayContaining([0, 1]));
  });

  it('returns the places unchanged for an unknown id', () => {
    expect(movePlace(places, { placeId: 'x', toDay: 1, toIndex: 0 })).toBe(
      places,
    );
  });
});

describe('compactDays', () => {
  it('renumbers later days when a day is empty', () => {
    const moved = movePlace(
      [createPlace('a', 1, 0), createPlace('b', 2, 0), createPlace('c', 3, 0)],
      { placeId: 'b', toDay: 1, toIndex: 1 },
    );
    const compacted = compactDays(moved);

    expect(getDayIds(compacted, 1)).toEqual(['a', 'b']);
    expect(getDayIds(compacted, 2)).toEqual(['c']);
    expect(getDayIds(compacted, 3)).toEqual([]);
  });

  it('leaves gap-free days alone', () => {
    expect(compactDays(places)).toEqual(places);
  });
});

describe('getChangedPlaces', () => {
  it('returns only the places whose day or order changed', () => {
    const moved = movePlace(places, { placeId: 'b', toDay: 1, toIndex: 0 });

    expect(getChangedPlaces(places, moved).map((place) => place.id)).toEqual([
      'a',
      'b',
    ]);
  });

  it('returns nothing for a drop that changes nothing', () => {
    const moved = movePlace(places, { placeId: 'a', toDay: 1, toIndex: 0 });

    expect(getChangedPlaces(places, moved)).toEqual([]);
  });
});
