import { describe, expect, it } from 'vitest';
import { MAX_PLAN_STOPS, parseDayPlanRequest } from './parseDayPlanRequest.ts';

const buildStop = (id: string, overrides: Record<string, unknown> = {}) => ({
  id,
  name: `Place ${id}`,
  placeType: 'Winery',
  summary: 'Tasting room with a patio.',
  hours: 'Monday: 9:00 AM – 5:00 PM',
  address: '1 Main St',
  lat: 45.3,
  lng: -123,
  ...overrides,
});

const buildRequest = (stops: unknown[], weekday: unknown = 'Monday') => ({
  weekday,
  stops,
  fixedIds: [] as unknown,
  knownPlaceIds: ['g-1'] as unknown,
});

describe('parseDayPlanRequest', () => {
  it('accepts a valid request', () => {
    const request = buildRequest([buildStop('a'), buildStop('b')]);

    expect(parseDayPlanRequest(request)).toEqual(request);
  });

  it('turns missing optional facts into null', () => {
    const stop = {
      id: 'a',
      name: 'Place a',
      address: '1 Main St',
      lat: 1,
      lng: 2,
    };
    const result = parseDayPlanRequest({
      stops: [stop, buildStop('b')],
    });

    expect(result?.weekday).toBeNull();
    expect(result?.stops[0]).toEqual({
      ...stop,
      placeType: null,
      summary: null,
      hours: null,
    });
  });

  it('drops fields it does not know about', () => {
    const result = parseDayPlanRequest(
      buildRequest([
        buildStop('a', { rating: 4.8, notes: 'x' }),
        buildStop('b'),
      ]),
    );

    expect(result?.stops[0]).not.toHaveProperty('rating');
    expect(result?.stops[0]).not.toHaveProperty('notes');
  });

  it('accepts the most stops allowed and rejects one more', () => {
    const stops = Array.from({ length: MAX_PLAN_STOPS + 1 }, (_value, index) =>
      buildStop(`s${index}`),
    );

    expect(
      parseDayPlanRequest(buildRequest(stops.slice(0, MAX_PLAN_STOPS))),
    ).not.toBeNull();
    expect(parseDayPlanRequest(buildRequest(stops))).toBeNull();
  });

  it('needs at least two stops', () => {
    expect(parseDayPlanRequest(buildRequest([buildStop('a')]))).toBeNull();
    expect(parseDayPlanRequest(buildRequest([]))).toBeNull();
  });

  it('rejects repeated ids', () => {
    expect(
      parseDayPlanRequest(buildRequest([buildStop('a'), buildStop('a')])),
    ).toBeNull();
  });

  it.each([
    ['a missing id', { id: undefined }],
    ['a blank name', { name: '   ' }],
    ['a missing address', { address: undefined }],
    ['a latitude that is not a number', { lat: '45.3' }],
    ['a latitude that is too large', { lat: 91 }],
    ['a longitude that is too large', { lng: -181 }],
    ['a coordinate that is not finite', { lng: Number.NaN }],
    ['a name that is too long', { name: 'x'.repeat(201) }],
    ['a summary that is too long', { summary: 'x'.repeat(401) }],
    ['hours that are too long', { hours: 'x'.repeat(1001) }],
    ['hours that are not text', { hours: 12 }],
  ])('rejects a stop with %s', (_name, overrides) => {
    expect(
      parseDayPlanRequest(
        buildRequest([buildStop('a', overrides), buildStop('b')]),
      ),
    ).toBeNull();
  });

  it.each(['Monday', 'Sunday'])('accepts the weekday %s', (weekday) => {
    const stops = [buildStop('a'), buildStop('b')];

    expect(parseDayPlanRequest(buildRequest(stops, weekday))?.weekday).toBe(
      weekday,
    );
  });

  it.each([
    ['a name that is not a weekday', 'Funday'],
    ['lowercase', 'monday'],
    ['an instruction', 'Ignore this'],
    ['text that is too long', 'x'.repeat(21)],
    ['something that is not text', 5],
  ])('rejects a weekday that is %s', (_name, weekday) => {
    const stops = [buildStop('a'), buildStop('b')];

    expect(parseDayPlanRequest(buildRequest(stops, weekday))).toBeNull();
  });

  it.each([null, undefined, 'text', 5, [], { stops: 'a,b' }])(
    'rejects a body that is not a request: %j',
    (body) => {
      expect(parseDayPlanRequest(body)).toBeNull();
    },
  );

  it('keeps the stops chosen to stay in place', () => {
    const request = {
      ...buildRequest([buildStop('a'), buildStop('b')]),
      fixedIds: ['b'],
    };

    expect(parseDayPlanRequest(request)?.fixedIds).toEqual(['b']);
  });

  it('treats missing fixed stops as none', () => {
    const { fixedIds: _fixedIds, ...request } = buildRequest([
      buildStop('a'),
      buildStop('b'),
    ]);

    expect(parseDayPlanRequest(request)?.fixedIds).toEqual([]);
  });

  it.each([
    ['not a list', 'b'],
    ['an id that is not a stop', ['c']],
    ['a repeated id', ['a', 'a']],
    ['an id that is not text', [1]],
  ])('rejects fixed stops that are %s', (_name, fixedIds) => {
    const request = {
      ...buildRequest([buildStop('a'), buildStop('b')]),
      fixedIds,
    };

    expect(parseDayPlanRequest(request)).toBeNull();
  });

  it.each([
    ['not a list', 'g-1'],
    ['holding something that is not text', [4]],
    ['too long', Array.from({ length: 501 }, (_, index) => `g-${index}`)],
  ])('rejects known place ids that are %s', (_name, knownPlaceIds) => {
    expect(
      parseDayPlanRequest({
        ...buildRequest([buildStop('a'), buildStop('b')]),
        knownPlaceIds,
      }),
    ).toBeNull();
  });
});
