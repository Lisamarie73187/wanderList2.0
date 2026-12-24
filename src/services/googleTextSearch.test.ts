import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { searchExplorePlaces } from './googleTextSearch.ts';

const fetchMock = vi.fn();
const AREA = { north: 32.85, south: 32.6, east: -117.0, west: -117.3 };

describe('searchExplorePlaces', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('GOOGLE_PLACES_API_KEY', 'test-key');
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('asks Google for the phrase, limited to the visible area', async () => {
    fetchMock.mockResolvedValue(Response.json({ places: [] }));

    await searchExplorePlaces({ query: 'coffee shop', area: AREA });

    const [url, init] = fetchMock.mock.calls[0];
    const body = JSON.parse(init.body);

    expect(url).toBe('https://places.googleapis.com/v1/places:searchText');
    expect(body.textQuery).toBe('coffee shop');
    expect(body.pageSize).toBe(10);
    expect(body.locationRestriction.rectangle).toEqual({
      low: { latitude: 32.6, longitude: -117.3 },
      high: { latitude: 32.85, longitude: -117.0 },
    });
    expect(new Headers(init.headers).get('X-Goog-FieldMask')).toContain(
      'places.rating',
    );
  });

  it('returns each place with its name, rating, and position', async () => {
    fetchMock.mockResolvedValue(
      Response.json({
        places: [
          {
            id: 'abc',
            displayName: { text: 'Bean There' },
            location: { latitude: 32.7, longitude: -117.2 },
            rating: 4.6,
          },
          {
            id: 'def',
            displayName: { text: 'New Cafe' },
            location: { latitude: 32.71, longitude: -117.19 },
          },
        ],
      }),
    );

    const places = await searchExplorePlaces({ query: 'coffee', area: AREA });

    expect(places).toEqual([
      {
        googlePlaceId: 'abc',
        name: 'Bean There',
        rating: 4.6,
        lat: 32.7,
        lng: -117.2,
      },
      {
        googlePlaceId: 'def',
        name: 'New Cafe',
        rating: null,
        lat: 32.71,
        lng: -117.19,
      },
    ]);
  });

  it('skips places that have no name or position', async () => {
    fetchMock.mockResolvedValue(
      Response.json({
        places: [{ id: 'x' }, { id: 'y', displayName: { text: 'Y' } }],
      }),
    );

    expect(await searchExplorePlaces({ query: 'coffee', area: AREA })).toEqual(
      [],
    );
  });

  it('returns nothing when Google finds nothing', async () => {
    fetchMock.mockResolvedValue(Response.json({}));

    expect(await searchExplorePlaces({ query: 'coffee', area: AREA })).toEqual(
      [],
    );
  });

  it('throws when Google fails', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }));

    await expect(
      searchExplorePlaces({ query: 'coffee', area: AREA }),
    ).rejects.toThrow();
  });
});
