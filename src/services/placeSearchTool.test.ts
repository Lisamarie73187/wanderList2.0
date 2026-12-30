import { beforeEach, describe, expect, it, vi } from 'vitest';
import { request } from '../test/dayPlanFixtures.ts';
import type { ExplorePlace } from '../types/explorePlace.ts';
import { searchExplorePlaces } from './googleTextSearch.ts';
import { runPlaceSearch } from './placeSearchTool.ts';

vi.mock('./googleTextSearch.ts', () => ({ searchExplorePlaces: vi.fn() }));

const found = (
  googlePlaceId: string,
  rating: number,
  reviewCount: number,
): ExplorePlace => ({
  googlePlaceId,
  name: `Place ${googlePlaceId}`,
  address: '2 Main St',
  rating,
  reviewCount,
  website: null,
  primaryType: 'restaurant',
  placeType: 'Restaurant',
  summary: 'Wood-fired pizza.',
  lat: 45.3,
  lng: -123,
});

beforeEach(() => {
  vi.resetAllMocks();
});

describe('runPlaceSearch', () => {
  it('searches near the stops and returns only popular places', async () => {
    vi.mocked(searchExplorePlaces).mockResolvedValue([
      found('g1', 4.6, 900),
      found('g2', 3.8, 900),
    ]);

    const outcome = await runPlaceSearch(
      { query: ' lunch ' },
      request.stops,
      [],
    );
    const [search] = vi.mocked(searchExplorePlaces).mock.calls[0];

    expect(search.query).toBe('lunch');
    expect(search.area.north).toBeGreaterThan(request.stops[0].lat);
    expect(outcome.isError).toBe(false);
    expect(outcome.places.map(({ googlePlaceId }) => googlePlaceId)).toEqual([
      'g1',
    ]);
    expect(JSON.parse(outcome.content)).toEqual([
      {
        place_id: 'g1',
        name: 'Place g1',
        kind: 'Restaurant',
        rating: 4.6,
        review_count: 900,
        summary: 'Wood-fired pizza.',
        address: '2 Main St',
      },
    ]);
  });

  it('leaves out places that are already in the trip', async () => {
    vi.mocked(searchExplorePlaces).mockResolvedValue([found('g1', 4.6, 900)]);

    const outcome = await runPlaceSearch({ query: 'lunch' }, request.stops, [
      'g1',
    ]);

    expect(outcome.places).toEqual([]);
  });

  it.each([
    ['no query', {}],
    ['an empty query', { query: '  ' }],
    ['a query that is too long', { query: 'x'.repeat(61) }],
    ['a query that is not text', { query: 4 }],
  ])('refuses %s without searching', async (_name, input) => {
    const outcome = await runPlaceSearch(input, request.stops, []);

    expect(outcome.isError).toBe(true);
    expect(searchExplorePlaces).not.toHaveBeenCalled();
  });

  it('tells Claude to carry on when the search fails', async () => {
    vi.mocked(searchExplorePlaces).mockRejectedValue(new Error('quota'));

    const outcome = await runPlaceSearch({ query: 'lunch' }, request.stops, []);

    expect(outcome).toEqual({
      content:
        'The search failed. Plan the day without suggestions for this gap.',
      isError: true,
      places: [],
    });
  });
});
