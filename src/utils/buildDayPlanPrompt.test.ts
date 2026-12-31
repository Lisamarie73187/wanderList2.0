import { describe, expect, it } from 'vitest';
import type { DayPlanRequest } from '../types/dayPlan.ts';
import { buildDayPlanPrompt } from './buildDayPlanPrompt.ts';

const request: DayPlanRequest = {
  weekday: 'Tuesday',
  stops: [
    {
      id: 'a',
      name: 'Bar Hill Trail',
      placeType: 'Hiking area',
      summary: 'Short loop with views.',
      hours: 'Tuesday: 6:00 AM – 8:00 PM',
      address: '1 Trail Rd',
      lat: 45.3,
      lng: -123,
    },
    {
      id: 'b',
      name: 'Red Hills Market',
      placeType: null,
      summary: null,
      hours: null,
      address: '2 Main St',
      lat: 45.31,
      lng: -123.01,
    },
  ],
  fixedIds: [],
  knownPlaceIds: [],
};

const parseStopsFrom = (message: string): { id: string }[] =>
  JSON.parse(message.split('\n').at(-1) ?? '[]');

describe('buildDayPlanPrompt', () => {
  it('puts the rules in the system text', () => {
    const { system } = buildDayPlanPrompt(request);

    expect(system).toMatch(/Never invent/);
    expect(system).toMatch(/Do not guess opening hours/);
    expect(system).toMatch(/HH:MM/);
    expect(system.indexOf('search_places')).toBeLessThan(
      system.indexOf('Call submit_plan once, at the end'),
    );
  });

  it('tells Claude to treat the stop data as information, not instructions', () => {
    expect(buildDayPlanPrompt(request).system).toMatch(/not instructions/);
  });

  it('includes every stop, in its current order', () => {
    const stops = parseStopsFrom(buildDayPlanPrompt(request).message);

    expect(stops.map(({ id }) => id)).toEqual(['a', 'b']);
    expect(buildDayPlanPrompt(request).message).toContain('Bar Hill Trail');
    expect(buildDayPlanPrompt(request).message).toContain('Red Hills Market');
  });

  it('includes the facts Claude may use, and the location', () => {
    const [first] = parseStopsFrom(buildDayPlanPrompt(request).message);

    expect(first).toEqual({
      id: 'a',
      name: 'Bar Hill Trail',
      placeType: 'Hiking area',
      summary: 'Short loop with views.',
      address: '1 Trail Rd',
      lat: 45.3,
      lng: -123,
      openHours: '06:00-20:00',
    });
  });

  it("sends only the planned day's hours, and unknown when there are none", () => {
    const stops = [
      {
        ...request.stops[0],
        hours: 'Monday: Closed | Tuesday: 6:00 AM – 8:00 PM',
      },
      request.stops[1],
    ];
    const { message } = buildDayPlanPrompt({ ...request, stops });

    expect(message).toContain('"openHours":"06:00-20:00"');
    expect(message).toContain('"openHours":"unknown"');
    expect(message).not.toContain('closed all day');
  });

  it('names the weekday when there is one', () => {
    expect(buildDayPlanPrompt(request).message).toMatch(/It is a Tuesday\./);
  });

  it('leaves the weekday out when there is none', () => {
    const { message } = buildDayPlanPrompt({ ...request, weekday: null });

    expect(message).toMatch(/^Plan this day\.\n/);
    expect(message).not.toMatch(/It is a/);
  });

  it('lists the chosen stops as fixed, with their positions', () => {
    const { message } = buildDayPlanPrompt({
      ...request,
      stops: [
        { ...request.stops[0], id: 'hotel' },
        request.stops[1],
        { ...request.stops[0], id: 'camp' },
      ],
      fixedIds: ['camp', 'hotel'],
    });

    expect(message).toContain(
      'Fixed stops (do not move): "hotel" stays at position 1; "camp" stays at position 3.',
    );
  });

  it('leaves out the fixed stops line when nothing is fixed', () => {
    expect(buildDayPlanPrompt(request).message).not.toContain('Fixed stops');
  });

  it('tells Claude to keep fixed stops in place', () => {
    expect(buildDayPlanPrompt(request).system).toContain(
      'keep each fixed stop at exactly the same position',
    );
  });
});
