import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchExplorePlaces } from '../../services/explorePlaces.ts';
import { fetchPlaceReasons } from '../../services/placeReasons.ts';
import { createQueryWrapper } from '../../test/createQueryWrapper.tsx';
import type { ExploreResult } from '../../types/exploreResult.ts';
import type { MapArea } from '../../types/mapArea.ts';
import { useExplorePlaces } from './useExplorePlaces.ts';

vi.mock('../../services/explorePlaces.ts', () => ({
  fetchExplorePlaces: vi.fn(),
}));
vi.mock('../../services/placeReasons.ts', () => ({
  fetchPlaceReasons: vi.fn(),
}));

const AREA: MapArea = { north: 33, south: 32.6, east: -117, west: -117.4 };
const place: ExploreResult = {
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
  photoSrc: null,
};

const renderExplore = (area: MapArea | null = AREA) =>
  renderHook(() => useExplorePlaces(area), { wrapper: createQueryWrapper() });

beforeEach(() => {
  vi.resetAllMocks();
});

describe('useExplorePlaces categories', () => {
  it('searches a category and loads the reasons for its places', async () => {
    vi.mocked(fetchExplorePlaces).mockResolvedValue([place]);
    vi.mocked(fetchPlaceReasons).mockResolvedValue([
      { id: 'abc', reason: 'Rated 4.6, a good stop on Main St.' },
    ]);
    const { result } = renderExplore();

    act(() =>
      result.current.searchCategory({
        label: 'Coffee shops',
        query: 'best coffee shops',
      }),
    );

    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(fetchExplorePlaces).toHaveBeenCalledWith('best coffee shops', AREA);
    expect(result.current.draft).toBe('Coffee shops');
    await waitFor(() =>
      expect(result.current.reasonById).toEqual({
        abc: 'Rated 4.6, a good stop on Main St.',
      }),
    );
    expect(fetchPlaceReasons).toHaveBeenCalledWith('Coffee shops', [place]);
  });

  it('reports that reasons are loading until they arrive', async () => {
    vi.mocked(fetchExplorePlaces).mockResolvedValue([place]);
    let resolveReasons: (
      value: { id: string; reason: string }[],
    ) => void = () => undefined;
    vi.mocked(fetchPlaceReasons).mockReturnValue(
      new Promise((resolve) => {
        resolveReasons = resolve;
      }),
    );
    const { result } = renderExplore();

    act(() =>
      result.current.searchCategory({ label: 'Coffee', query: 'coffee' }),
    );

    await waitFor(() => expect(result.current.areReasonsLoading).toBe(true));

    act(() =>
      resolveReasons([{ id: 'abc', reason: 'Coffee roaster on Main.' }]),
    );

    await waitFor(() => expect(result.current.areReasonsLoading).toBe(false));
  });

  it('does not ask for reasons on a typed search', async () => {
    vi.mocked(fetchExplorePlaces).mockResolvedValue([place]);
    const { result } = renderExplore();

    act(() => result.current.handleChange('coffee'));
    act(() => result.current.submit());
    await waitFor(() => expect(result.current.status).toBe('ready'));

    expect(fetchPlaceReasons).not.toHaveBeenCalled();
    expect(result.current.reasonById).toEqual({});
  });

  it('still shows the places when the reasons fail', async () => {
    vi.mocked(fetchExplorePlaces).mockResolvedValue([place]);
    vi.mocked(fetchPlaceReasons).mockRejectedValue(new Error('x'));
    const { result } = renderExplore();

    act(() =>
      result.current.searchCategory({ label: 'Coffee', query: 'coffee' }),
    );

    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(result.current.places).toEqual([place]);
    expect(result.current.reasonById).toEqual({});
  });
});
