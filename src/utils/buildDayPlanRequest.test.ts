import { describe, expect, it } from 'vitest';
import { createPlace } from '../test/createPlace.ts';
import { buildDayPlanRequest } from './buildDayPlanRequest.ts';

const cafe = {
  ...createPlace('cafe', 2, 1),
  name: 'Bean There',
  category: 'Coffee shop',
  description: 'Local roaster.',
  hours: 'Monday: 7:00 AM – 3:00 PM',
  address: '1 Main St',
  lat: 32.7,
  lng: -117.2,
  rating: 4.6,
  notes: 'Bring cash',
};
const museum = createPlace('museum', 2, 0);
const otherDay = createPlace('beach', 1, 0);

describe('buildDayPlanRequest', () => {
  it('sends only the facts the planner may use', () => {
    const { stops } = buildDayPlanRequest([cafe], 2, null, [], []);

    expect(stops).toEqual([
      {
        id: 'cafe',
        name: 'Bean There',
        placeType: 'Coffee shop',
        summary: 'Local roaster.',
        hours: 'Monday: 7:00 AM – 3:00 PM',
        address: '1 Main St',
        lat: 32.7,
        lng: -117.2,
      },
    ]);
  });

  it('keeps only the chosen day, in its current order', () => {
    const { stops } = buildDayPlanRequest(
      [cafe, otherDay, museum],
      2,
      null,
      [],
      [],
    );

    expect(stops.map(({ id }) => id)).toEqual(['museum', 'cafe']);
  });

  it('works out the weekday from the trip start date', () => {
    expect(buildDayPlanRequest([cafe], 2, '2026-12-28', [], []).weekday).toBe(
      'Tuesday',
    );
  });

  it('sends no weekday when the trip has no dates', () => {
    expect(buildDayPlanRequest([cafe], 2, null, [], []).weekday).toBeNull();
    expect(buildDayPlanRequest([cafe], 2, '', [], []).weekday).toBeNull();
  });

  it('passes along the stops chosen to stay in place', () => {
    expect(
      buildDayPlanRequest([cafe], 2, null, [cafe.id], []).fixedIds,
    ).toEqual([cafe.id]);
  });

  it('lists the Google ids of every place already in the trip', () => {
    const tripPlaces = [
      { ...cafe, google_place_id: 'g-cafe' },
      { ...museum, google_place_id: 'g-museum' },
      { ...otherDay, google_place_id: null },
    ];

    expect(
      buildDayPlanRequest([cafe], 2, null, [], tripPlaces).knownPlaceIds,
    ).toEqual(['g-cafe', 'g-museum']);
  });
});
