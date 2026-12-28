import { describe, expect, it } from 'vitest';
import { createPlace } from '../test/createPlace.ts';
import type { Place } from '../types/place.ts';
import { applyDayOrder } from './applyDayOrder.ts';
import { getChangedPlaces } from './getChangedPlaces.ts';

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

describe('applyDayOrder', () => {
  it('puts the day in the given order', () => {
    const ordered = applyDayOrder(places, 1, ['c', 'a', 'b']);

    expect(getDayIds(ordered, 1)).toEqual(['c', 'a', 'b']);
  });

  it('leaves the other days alone', () => {
    const ordered = applyDayOrder(places, 1, ['c', 'a', 'b']);

    expect(getDayIds(ordered, 2)).toEqual(['d', 'e']);
    expect(ordered.filter((place) => place.day === 2)).toEqual(
      places.filter((place) => place.day === 2),
    );
  });

  it('keeps every other field on the reordered places', () => {
    const ordered = applyDayOrder(places, 1, ['c', 'a', 'b']);
    const moved = ordered.find((place) => place.id === 'c');

    expect(moved).toEqual({ ...createPlace('c', 1, 0) });
  });

  it('reports only the places whose position changed', () => {
    const ordered = applyDayOrder(places, 1, ['a', 'c', 'b']);

    expect(getChangedPlaces(places, ordered).map(({ id }) => id)).toEqual([
      'b',
      'c',
    ]);
  });

  it('changes nothing when the order is already the same', () => {
    const ordered = applyDayOrder(places, 1, ['a', 'b', 'c']);

    expect(getChangedPlaces(places, ordered)).toEqual([]);
  });

  it.each([
    ['a stop is missing', ['a', 'b']],
    ['a stop is added', ['a', 'b', 'c', 'd']],
    ['a stop is repeated', ['a', 'a', 'b']],
    ['an id is unknown', ['a', 'b', 'x']],
    ['the list is empty', []],
  ])('returns the places unchanged when %s', (_case, orderedIds) => {
    expect(applyDayOrder(places, 1, orderedIds)).toBe(places);
  });

  it('returns the places unchanged for a day that does not exist', () => {
    expect(applyDayOrder(places, 9, ['a'])).toBe(places);
  });
});
