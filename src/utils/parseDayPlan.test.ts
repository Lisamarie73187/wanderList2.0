import { describe, expect, it } from 'vitest';
import type { DayPlanStop } from '../types/dayPlan.ts';
import { parseDayPlan } from './parseDayPlan.ts';

const buildStop = (
  id: string,
  name: string,
  placeType: string,
): DayPlanStop => ({
  id,
  name,
  placeType,
  summary: null,
  hours: null,
  address: '1 Main St, Dundee',
  lat: 45.3,
  lng: -123,
});

const stops = [
  buildStop('a', 'Bar Hill Trail', 'Hiking area'),
  buildStop('b', 'Red Hills Market', 'Restaurant'),
  buildStop('c', 'Sokol Blosser', 'Winery'),
];
const validPlan = {
  order: [
    { id: 'a', time: '09:00' },
    { id: 'b', time: '12:30' },
    { id: 'c', time: '15:00' },
  ],
  reason:
    'Starts with the trail, then lunch at Red Hills Market and the winery.',
  suggestions: [],
};

const problemOf = (input: unknown) => {
  const check = parseDayPlan(input, stops);

  return check.isValid ? null : check.problem;
};

describe('parseDayPlan', () => {
  it('accepts a plan with every stop once, in time order', () => {
    expect(parseDayPlan(validPlan, stops)).toEqual({
      isValid: true,
      plan: validPlan,
    });
  });

  it('accepts the same order the day already has', () => {
    expect(parseDayPlan(validPlan, [...stops].reverse()).isValid).toBe(true);
  });

  it('trims the reason and drops fields it does not know about', () => {
    const check = parseDayPlan(
      {
        order: validPlan.order.map((entry) => ({ ...entry, note: 'x' })),
        reason: `  ${validPlan.reason}  `,
        extra: true,
      },
      stops,
    );

    expect(check).toEqual({ isValid: true, plan: validPlan });
  });

  it.each([null, 'text', 5, []])(
    'rejects an input that is not a plan: %j',
    (input) => {
      expect(parseDayPlan(input, stops).isValid).toBe(false);
    },
  );

  it('rejects a plan missing its list or its reason', () => {
    expect(problemOf({ reason: validPlan.reason })).toMatch(/"order" list/);
    expect(problemOf({ order: validPlan.order })).toMatch(/"reason" sentence/);
  });

  it.each([
    ['an entry that is not an object', ['a']],
    ['an entry with no time', [{ id: 'a' }]],
    ['a time that is not HH:MM', [{ id: 'a', time: '9:00' }]],
    ['a time with AM or PM', [{ id: 'a', time: '09:00 AM' }]],
    ['an hour past 23', [{ id: 'a', time: '24:00' }]],
    ['minutes past 59', [{ id: 'a', time: '09:60' }]],
  ])('rejects %s', (_name, order) => {
    expect(problemOf({ order, reason: validPlan.reason })).toMatch(/HH:MM/);
  });

  it('rejects a stop that is missing', () => {
    expect(
      problemOf({ ...validPlan, order: validPlan.order.slice(0, 2) }),
    ).toBe('"c" is missing from the order.');
  });

  it('rejects a stop that is not in the day', () => {
    const order = [
      ...validPlan.order.slice(0, 2),
      { id: 'zzz', time: '15:00' },
    ];

    expect(problemOf({ ...validPlan, order })).toBe(
      '"zzz" is not one of the day\'s stops.',
    );
  });

  it('rejects a stop that appears twice', () => {
    const order = [...validPlan.order, { id: 'a', time: '17:00' }];

    expect(problemOf({ ...validPlan, order })).toBe(
      '"a" appears more than once.',
    );
  });

  it('cuts a very long unknown id when it echoes it back', () => {
    const order = [{ id: 'x'.repeat(500), time: '09:00' }];

    expect(problemOf({ ...validPlan, order })?.length).toBeLessThan(100);
  });

  it('rejects times that do not move forward', () => {
    const order = [
      { id: 'a', time: '12:30' },
      { id: 'b', time: '12:30' },
      { id: 'c', time: '15:00' },
    ];

    expect(problemOf({ ...validPlan, order })).toBe(
      'The time 12:30 must be later than the stop before it.',
    );
  });

  it('rejects a reason that is too short or too long', () => {
    expect(problemOf({ ...validPlan, reason: 'Good.' })).toMatch(/characters/);
    expect(problemOf({ ...validPlan, reason: 'x'.repeat(201) })).toMatch(
      /characters/,
    );
  });

  it.each([
    'Starts with the trail, then the top-rated winery.',
    'Lunch while the market is open, then the winery.',
    'Wine tasting for about $20 after the hike.',
    'Hike for 3 hours, then lunch and the winery.',
  ])('rejects a reason with a claim that was not given: "%s"', (reason) => {
    expect(problemOf({ ...validPlan, reason })).toMatch(/was not given/);
  });

  it('allows a number that appears in the stop facts', () => {
    const numbered = [buildStop('a', 'Route 99 Diner', 'Restaurant'), stops[1]];
    const check = parseDayPlan(
      {
        order: [
          { id: 'a', time: '09:00' },
          { id: 'b', time: '12:30' },
        ],
        reason: 'Breakfast at Route 99 Diner, then lunch at the market.',
      },
      numbered,
    );

    expect(check.isValid).toBe(true);
  });

  describe('fixed stops', () => {
    const fixedIds = ['hotel', 'camp'];
    const lodgingStops = [
      buildStop('hotel', 'Hood River Inn', 'Hotel'),
      buildStop('a', 'Bar Hill Trail', 'Hiking area'),
      buildStop('camp', 'Lost Lake Campground', 'Campground'),
      buildStop('b', 'Red Hills Market', 'Restaurant'),
    ];
    const planFor = (ids: string[]) => ({
      order: ids.map((id, index) => ({ id, time: `1${index}:00` })),
      reason: 'Keeps the stays in place around the trail and market.',
    });

    it('accepts a plan that leaves fixed stops where they were', () => {
      expect(
        parseDayPlan(
          planFor(['hotel', 'a', 'camp', 'b']),
          lodgingStops,
          fixedIds,
        ).isValid,
      ).toBe(true);
    });

    it.each([
      [
        ['a', 'hotel', 'camp', 'b'],
        '"hotel" is fixed and must stay at position 1.',
      ],
      [
        ['hotel', 'camp', 'a', 'b'],
        '"camp" is fixed and must stay at position 3.',
      ],
    ])('rejects a plan that moves a fixed stop', (ids, problem) => {
      const check = parseDayPlan(planFor(ids), lodgingStops, fixedIds);

      expect(check.isValid ? null : check.problem).toBe(problem);
    });

    it('lets lodging move when it was not chosen to stay', () => {
      expect(
        parseDayPlan(planFor(['a', 'hotel', 'b', 'camp']), lodgingStops)
          .isValid,
      ).toBe(true);
    });
  });
});
