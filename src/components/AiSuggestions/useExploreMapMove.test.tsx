import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchExplorePlaces } from '../../services/explorePlaces.ts';
import { createQueryWrapper } from '../../test/createQueryWrapper.tsx';
import type { ExploreResult } from '../../types/exploreResult.ts';
import type { MapArea } from '../../types/mapArea.ts';
import { useExplorePlaces } from './useExplorePlaces.ts';

vi.mock('../../services/explorePlaces.ts', () => ({
  fetchExplorePlaces: vi.fn(),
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

beforeEach(() => {
  vi.resetAllMocks();
});

describe('useExplorePlaces when the map moves', () => {
  it('can repeat the same search after the map moves', async () => {
    vi.mocked(fetchExplorePlaces).mockResolvedValue([place]);
    const panned: MapArea = { ...AREA, east: -116.5, west: -116.9 };
    const { result, rerender } = renderHook(
      ({ area }) => useExplorePlaces(area),
      { wrapper: createQueryWrapper(), initialProps: { area: AREA } },
    );

    act(() => result.current.handleChange('coffee'));
    act(() => result.current.submit());
    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(result.current.hasMoved).toBe(false);

    rerender({ area: panned });
    expect(result.current.hasMoved).toBe(true);

    act(() => result.current.searchHere());

    await waitFor(() =>
      expect(fetchExplorePlaces).toHaveBeenLastCalledWith('coffee', panned),
    );
    expect(result.current.hasMoved).toBe(false);
  });

  it('keeps the same places when the map moves until searching here', async () => {
    vi.mocked(fetchExplorePlaces).mockResolvedValue([place]);
    const panned: MapArea = { ...AREA, east: -116.5, west: -116.9 };
    const { result, rerender } = renderHook(
      ({ area }) => useExplorePlaces(area),
      { wrapper: createQueryWrapper(), initialProps: { area: AREA } },
    );

    act(() => result.current.handleChange('coffee'));
    act(() => result.current.submit());
    await waitFor(() => expect(result.current.status).toBe('ready'));

    rerender({ area: panned });

    expect(result.current.places).toEqual([place]);
    expect(result.current.status).toBe('ready');
    expect(fetchExplorePlaces).toHaveBeenCalledTimes(1);
  });
});
