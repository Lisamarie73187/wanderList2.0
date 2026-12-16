import { describe, expect, it } from 'vitest';
import type { Place } from '../types/place.ts';
import { groupPlacesByDay } from './groupPlacesByDay.ts';

const createPlace = (id: string, day: number, orderIndex: number): Place => ({
  id,
  trip_id: 'trip-1',
  day,
  order_index: orderIndex,
  name: id,
  address: '1 Main St',
  lat: 0,
  lng: 0,
  appointments: null,
  category: null,
  created_at: '2026-01-01T00:00:00Z',
  description: null,
  google_place_id: null,
  hours: null,
  long_description: null,
  menu_url: null,
  notes: null,
  phone: null,
  photo_url: null,
  rating: null,
  review_count: null,
  user_id: null,
  website: null,
});

const getNumbers = (days: ReturnType<typeof groupPlacesByDay>) =>
  days.map(({ day, places }) => ({
    day,
    numbers: places.map((place) => place.number),
  }));

const getColorIndexes = (days: ReturnType<typeof groupPlacesByDay>) =>
  days.map(({ colorIndex }) => colorIndex);

describe('groupPlacesByDay', () => {
  it('returns no days when there are no places', () => {
    expect(groupPlacesByDay([])).toEqual([]);
  });

  it('restarts the numbers at 1 on each day', () => {
    const places = [
      createPlace('a', 1, 0),
      createPlace('b', 1, 1),
      createPlace('c', 1, 2),
      createPlace('d', 2, 0),
      createPlace('e', 2, 1),
    ];

    expect(getNumbers(groupPlacesByDay(places))).toEqual([
      { day: 1, numbers: [1, 2, 3] },
      { day: 2, numbers: [1, 2] },
    ]);
  });

  it('orders by day and then position, whatever order they arrive in', () => {
    const places = [
      createPlace('late', 2, 1),
      createPlace('second', 1, 5),
      createPlace('first', 1, 2),
      createPlace('early', 2, 0),
    ];
    const days = groupPlacesByDay(places);

    expect(
      days.map(({ places: dayPlaces }) => dayPlaces.map((p) => p.id)),
    ).toEqual([
      ['first', 'second'],
      ['early', 'late'],
    ]);
    expect(getNumbers(days)).toEqual([
      { day: 1, numbers: [1, 2] },
      { day: 2, numbers: [1, 2] },
    ]);
  });

  it('skips empty days without leaving gaps in the colors', () => {
    const places = [createPlace('a', 1, 0), createPlace('b', 3, 0)];

    expect(getNumbers(groupPlacesByDay(places))).toEqual([
      { day: 1, numbers: [1] },
      { day: 3, numbers: [1] },
    ]);
    expect(getColorIndexes(groupPlacesByDay(places))).toEqual([0, 1]);
  });

  it('gives each day its own color and repeats them after the last', () => {
    const places = Array.from({ length: 12 }, (_, index) =>
      createPlace(`place-${index}`, index + 1, 0),
    );

    expect(getColorIndexes(groupPlacesByDay(places))).toEqual([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1,
    ]);
  });
});
