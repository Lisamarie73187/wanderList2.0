import { describe, expect, it } from 'vitest';
import { request } from '../test/dayPlanFixtures.ts';
import type { ExplorePlace } from '../types/explorePlace.ts';
import { parseSuggestions } from './parseSuggestions.ts';

const place = (googlePlaceId: string, name: string): ExplorePlace => ({
  googlePlaceId,
  name,
  address: '2 Main St',
  rating: 4.6,
  reviewCount: 900,
  website: null,
  primaryType: 'restaurant',
  placeType: 'Restaurant',
  summary: 'Wood-fired pizza and salads.',
  lat: 45.3,
  lng: -123,
});

const found = new Map([
  ['g1', place('g1', 'Pizza Barn')],
  ['g2', place('g2', 'Taqueria Sol')],
  ['g3', place('g3', 'Noodle House')],
  ['g4', place('g4', 'Soup Shed')],
]);

const suggestion = (placeId: string, overrides = {}) => ({
  place_id: placeId,
  gap: 'Lunch after Bar Hill Trail',
  after_stop_id: 'a',
  reason: 'Wood-fired pizza a short walk from the trail.',
  ...overrides,
});

const check = (value: unknown) => parseSuggestions(value, request.stops, found);

describe('parseSuggestions', () => {
  it('turns valid suggestions into places from the search results', () => {
    expect(check([suggestion('g1')])).toEqual({
      isValid: true,
      suggestions: [
        {
          place: found.get('g1'),
          gap: 'Lunch after Bar Hill Trail',
          afterStopId: 'a',
          reason: 'Wood-fired pizza a short walk from the trail.',
        },
      ],
    });
  });

  it('accepts no suggestions at all', () => {
    expect(check([])).toEqual({ isValid: true, suggestions: [] });
    expect(check(undefined)).toEqual({ isValid: true, suggestions: [] });
  });

  it.each([
    ['a place that no search returned', [suggestion('made-up')]],
    ['the same place twice', [suggestion('g1'), suggestion('g1')]],
    [
      'a gap after a stop that is not in the day',
      [suggestion('g1', { after_stop_id: 'zzz' })],
    ],
    [
      'more than three places for one gap',
      ['g1', 'g2', 'g3', 'g4'].map((id) => suggestion(id)),
    ],
    ['a missing reason', [suggestion('g1', { reason: '' })]],
    ['a list that is not a list', 'g1'],
    [
      'a reason that brings up ratings',
      [suggestion('g1', { reason: 'The best rated pizza in town.' })],
    ],
    [
      'a gap with a number that is not in the facts',
      [suggestion('g1', { gap: 'Something after 4 pm' })],
    ],
  ])('rejects %s', (_name, value) => {
    expect(check(value).isValid).toBe(false);
  });

  it('allows a place whose own name holds a banned word', () => {
    const starFound = new Map([['g9', place('g9', 'Five Star Pizza')]]);

    expect(
      parseSuggestions(
        [
          suggestion('g9', {
            reason: 'Five Star Pizza is right by the trail.',
          }),
        ],
        request.stops,
        starFound,
      ).isValid,
    ).toBe(true);
  });
});
