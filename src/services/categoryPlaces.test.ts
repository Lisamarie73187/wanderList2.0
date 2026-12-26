import { beforeEach, describe, expect, it, vi } from 'vitest';
import { attachTopPlaces } from './categoryPlaces.ts';
import { findTopPlaceId } from './googleTextSearch.ts';

vi.mock('./googleTextSearch.ts', () => ({ findTopPlaceId: vi.fn() }));

const AREA = { north: 33, south: 32.6, east: -117, west: -117.4 };
const categories = [
  { label: 'Beaches', query: 'beaches' },
  { label: 'Tacos', query: 'taco shops' },
];

describe('attachTopPlaces', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('adds the top place id found for each category', async () => {
    vi.mocked(findTopPlaceId).mockImplementation(async ({ query }) =>
      query === 'beaches' ? 'place-1' : 'place-2',
    );

    expect(await attachTopPlaces(categories, AREA)).toEqual([
      { label: 'Beaches', query: 'beaches', topPlaceId: 'place-1' },
      { label: 'Tacos', query: 'taco shops', topPlaceId: 'place-2' },
    ]);
    expect(findTopPlaceId).toHaveBeenCalledWith({
      query: 'beaches',
      area: AREA,
    });
  });

  it('leaves the photo empty for a category whose lookup fails', async () => {
    vi.mocked(findTopPlaceId)
      .mockResolvedValueOnce('place-1')
      .mockRejectedValueOnce(new Error('down'));

    expect(await attachTopPlaces(categories, AREA)).toEqual([
      { label: 'Beaches', query: 'beaches', topPlaceId: 'place-1' },
      { label: 'Tacos', query: 'taco shops', topPlaceId: null },
    ]);
  });

  it('leaves the photo empty when nothing is found', async () => {
    vi.mocked(findTopPlaceId).mockResolvedValue(null);

    const result = await attachTopPlaces(categories, AREA);

    expect(result.map(({ topPlaceId }) => topPlaceId)).toEqual([null, null]);
  });
});
