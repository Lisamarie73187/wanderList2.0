import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  clearTextSearchCaches,
  findTopPlaceId,
  searchExplorePlaces,
} from './googleTextSearch.ts';

const fetchMock = vi.fn();
const AREA = { north: 32.85, south: 32.6, east: -117.0, west: -117.3 };

describe('searchExplorePlaces', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clearTextSearchCaches();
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
    expect(new Headers(init.headers).get('X-Goog-FieldMask')).toContain(
      'places.editorialSummary',
    );
    expect(new Headers(init.headers).get('X-Goog-FieldMask')).toContain(
      'places.userRatingCount',
    );
  });

  it('answers a repeat search from the cache without asking Google again', async () => {
    fetchMock.mockResolvedValue(Response.json({ places: [] }));

    await searchExplorePlaces({ query: 'Coffee Shop', area: AREA });
    await searchExplorePlaces({ query: ' coffee shop ', area: AREA });

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('does not cache a failed search', async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 500 }));
    fetchMock.mockResolvedValueOnce(Response.json({ places: [] }));

    await expect(
      searchExplorePlaces({ query: 'coffee', area: AREA }),
    ).rejects.toThrow();
    await searchExplorePlaces({ query: 'coffee', area: AREA });

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('returns each place with its name, type, description, rating, review count, and position', async () => {
    fetchMock.mockResolvedValue(
      Response.json({
        places: [
          {
            id: 'abc',
            displayName: { text: 'Bean There' },
            formattedAddress: '1 Main St, Sacramento, CA',
            location: { latitude: 32.7, longitude: -117.2 },
            rating: 4.6,
            userRatingCount: 812,
            primaryType: 'coffee_shop',
            primaryTypeDisplayName: { text: 'Coffee shop' },
            editorialSummary: { text: 'Local roaster with pastries.' },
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
        address: '1 Main St, Sacramento, CA',
        rating: 4.6,
        reviewCount: 812,
        website: null,
        primaryType: 'coffee_shop',
        placeType: 'Coffee shop',
        summary: 'Local roaster with pastries.',
        lat: 32.7,
        lng: -117.2,
      },
      {
        googlePlaceId: 'def',
        name: 'New Cafe',
        address: '',
        rating: null,
        reviewCount: null,
        website: null,
        primaryType: null,
        placeType: null,
        summary: null,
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

describe('findTopPlaceId', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clearTextSearchCaches();
    vi.stubEnv('GOOGLE_PLACES_API_KEY', 'test-key');
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('asks Google for only the id of the best match in the area', async () => {
    fetchMock.mockResolvedValue(Response.json({ places: [{ id: 'abc' }] }));

    const id = await findTopPlaceId({ query: 'beaches', area: AREA });

    const [, init] = fetchMock.mock.calls[0];
    const body = JSON.parse(init.body);

    expect(id).toBe('abc');
    expect(body.pageSize).toBe(1);
    expect(body.locationRestriction.rectangle.low).toEqual({
      latitude: 32.6,
      longitude: -117.3,
    });
    expect(new Headers(init.headers).get('X-Goog-FieldMask')).toBe('places.id');
  });

  it('returns null when nothing matches', async () => {
    fetchMock.mockResolvedValue(Response.json({}));

    expect(await findTopPlaceId({ query: 'beaches', area: AREA })).toBeNull();
  });

  it('remembers the top place, including finding nothing', async () => {
    fetchMock.mockResolvedValue(Response.json({}));

    await findTopPlaceId({ query: 'beaches', area: AREA });
    await findTopPlaceId({ query: 'beaches', area: AREA });

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('throws when Google fails', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 500 }));

    await expect(
      findTopPlaceId({ query: 'beaches', area: AREA }),
    ).rejects.toThrow();
  });
});
