import { beforeEach, describe, expect, it, vi } from 'vitest';
import { authorizedFetch } from './authorizedFetch.ts';
import { fetchExplorePlaces } from './explorePlaces.ts';

vi.mock('./authorizedFetch.ts', () => ({ authorizedFetch: vi.fn() }));

const AREA = { north: 33, south: 32.6, east: -117, west: -117.4 };
const place = {
  googlePlaceId: 'abc',
  name: 'Bean There',
  address: '1 Main St',
  rating: 4.6,
  primaryType: 'coffee_shop',
  placeType: 'Coffee shop',
  summary: null,
  lat: 32.7,
  lng: -117.2,
};

beforeEach(() => {
  vi.resetAllMocks();
});

describe('fetchExplorePlaces', () => {
  it('sends the phrase and area and adds a photo address to each place', async () => {
    vi.mocked(authorizedFetch).mockResolvedValue(
      Response.json({ places: [place] }),
    );

    const places = await fetchExplorePlaces('coffee', AREA);
    const [url, init] = vi.mocked(authorizedFetch).mock.calls[0];

    expect(url).toBe('/api/places/explore');
    expect(JSON.parse(String(init?.body))).toEqual({
      ...AREA,
      query: 'coffee',
    });
    expect(places).toEqual([{ ...place, photoSrc: '/api/places/abc/photo' }]);
  });

  it('throws when the server says no', async () => {
    vi.mocked(authorizedFetch).mockResolvedValue(
      new Response(null, { status: 502 }),
    );

    await expect(fetchExplorePlaces('coffee', AREA)).rejects.toThrow();
  });
});
