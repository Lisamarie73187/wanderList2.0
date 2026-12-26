import { beforeEach, describe, expect, it, vi } from 'vitest';
import { authorizedFetch } from './authorizedFetch.ts';
import { fetchSuggestionCategories } from './suggestionCategories.ts';

vi.mock('./authorizedFetch.ts', () => ({ authorizedFetch: vi.fn() }));

const AREA = { north: 33, south: 32.6, east: -117, west: -117.4 };

beforeEach(() => {
  vi.resetAllMocks();
});

describe('fetchSuggestionCategories', () => {
  it('turns each top place into a photo address, or none', async () => {
    vi.mocked(authorizedFetch).mockResolvedValue(
      Response.json({
        categories: [
          { label: 'Beaches', query: 'beaches', topPlaceId: 'abc' },
          { label: 'Hikes', query: 'hikes', topPlaceId: null },
        ],
      }),
    );

    expect(await fetchSuggestionCategories(AREA)).toEqual([
      { label: 'Beaches', query: 'beaches', photoSrc: '/api/places/abc/photo' },
      { label: 'Hikes', query: 'hikes', photoSrc: null },
    ]);
    expect(vi.mocked(authorizedFetch).mock.calls[0][0]).toBe(
      '/api/suggestions/categories',
    );
  });

  it('throws when the server says no', async () => {
    vi.mocked(authorizedFetch).mockResolvedValue(
      new Response(null, { status: 429 }),
    );

    await expect(fetchSuggestionCategories(AREA)).rejects.toThrow();
  });
});
