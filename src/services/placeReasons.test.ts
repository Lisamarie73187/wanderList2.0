import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ExploreResult } from '../types/exploreResult.ts';
import { authorizedFetch } from './authorizedFetch.ts';
import { fetchPlaceReasons } from './placeReasons.ts';

vi.mock('./authorizedFetch.ts', () => ({ authorizedFetch: vi.fn() }));

const place: ExploreResult = {
  googlePlaceId: 'abc',
  name: 'Bean There',
  address: '1 Main St',
  rating: 4.6,
  reviewCount: 320,
  website: null,
  primaryType: 'coffee_shop',
  placeType: 'Coffee shop',
  summary: 'Local roaster.',
  lat: 32.7,
  lng: -117.2,
  photoSrc: '/api/places/abc/photo',
};

beforeEach(() => {
  vi.resetAllMocks();
});

describe('fetchPlaceReasons', () => {
  it('sends only the facts Claude may use, and never the rating', async () => {
    vi.mocked(authorizedFetch).mockResolvedValue(
      Response.json({ reasons: [{ id: 'abc', reason: 'Local roaster.' }] }),
    );

    const reasons = await fetchPlaceReasons('Coffee', [place]);
    const [, init] = vi.mocked(authorizedFetch).mock.calls[0];

    expect(JSON.parse(String(init?.body))).toEqual({
      category: 'Coffee',
      places: [
        {
          id: 'abc',
          name: 'Bean There',
          placeType: 'Coffee shop',
          summary: 'Local roaster.',
          address: '1 Main St',
        },
      ],
    });
    expect(reasons).toEqual([{ id: 'abc', reason: 'Local roaster.' }]);
  });

  it('throws when the server says no', async () => {
    vi.mocked(authorizedFetch).mockResolvedValue(
      new Response(null, { status: 500 }),
    );

    await expect(fetchPlaceReasons('Coffee', [place])).rejects.toThrow();
  });
});
