import { beforeEach, describe, expect, it, vi } from 'vitest';
import { searchExplorePlaces } from '../../../../services/googleTextSearch.ts';
import { guardLookup } from '../../_lib/guard.ts';
import { POST } from './route.ts';

vi.mock('../../_lib/guard.ts', () => ({ guardLookup: vi.fn() }));
vi.mock('../../../../services/googleTextSearch.ts', () => ({
  searchExplorePlaces: vi.fn(),
}));

const AREA = { north: 32.85, south: 32.6, east: -117.0, west: -117.3 };
const places = [
  {
    googlePlaceId: 'abc',
    name: 'Bean There',
    address: '1 Main St',
    rating: 4.6,
    reviewCount: 320,
    website: null,
    primaryType: 'coffee_shop',
    placeType: 'Coffee shop',
    summary: null,
    lat: 32.7,
    lng: -117.2,
  },
];

const post = (body: unknown) =>
  POST(
    new Request('http://localhost/api/places/explore', {
      method: 'POST',
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  );

describe('POST /api/places/explore', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(guardLookup).mockResolvedValue(null);
    vi.mocked(searchExplorePlaces).mockResolvedValue(places);
  });

  it('returns the places for the phrase and area', async () => {
    const response = await post({ ...AREA, query: ' coffee shop ' });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ places });
    expect(searchExplorePlaces).toHaveBeenCalledWith({
      query: 'coffee shop',
      area: AREA,
    });
  });

  it('stops at the guard without searching', async () => {
    vi.mocked(guardLookup).mockResolvedValue(
      new Response(null, { status: 401 }),
    );

    const response = await post({ ...AREA, query: 'coffee' });

    expect(response.status).toBe(401);
    expect(searchExplorePlaces).not.toHaveBeenCalled();
  });

  it('rejects a bad request without searching', async () => {
    expect((await post({ ...AREA })).status).toBe(400);
    expect((await post('not json')).status).toBe(400);
    expect(searchExplorePlaces).not.toHaveBeenCalled();
  });

  it('answers 502 when Google fails', async () => {
    vi.mocked(searchExplorePlaces).mockRejectedValue(new Error('down'));

    expect((await post({ ...AREA, query: 'coffee' })).status).toBe(502);
  });
});
