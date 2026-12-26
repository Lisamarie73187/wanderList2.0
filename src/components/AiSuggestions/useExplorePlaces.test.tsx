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
  lat: 32.7,
  lng: -117.2,
  photoSrc: null,
};

const renderExplore = (area: MapArea | null = AREA) =>
  renderHook(() => useExplorePlaces(area), { wrapper: createQueryWrapper() });

beforeEach(() => {
  vi.resetAllMocks();
});

describe('useExplorePlaces', () => {
  it('shows nothing until a search is submitted', () => {
    const { result } = renderExplore();

    act(() => result.current.handleChange('coffee shop'));

    expect(result.current.status).toBe('idle');
    expect(fetchExplorePlaces).not.toHaveBeenCalled();
  });

  it('cannot submit an empty or one-letter phrase', () => {
    const { result } = renderExplore();

    act(() => result.current.handleChange('  '));
    expect(result.current.canSubmit).toBe(false);

    act(() => result.current.handleChange('c'));
    expect(result.current.canSubmit).toBe(false);
  });

  it('cannot submit before the map has an area', () => {
    const { result } = renderExplore(null);

    act(() => result.current.handleChange('coffee'));

    expect(result.current.canSubmit).toBe(false);
  });

  it('searches the trimmed phrase in the visible area', async () => {
    vi.mocked(fetchExplorePlaces).mockResolvedValue([place]);
    const { result } = renderExplore();

    act(() => result.current.handleChange(' coffee shop '));
    act(() => result.current.submit());

    expect(result.current.status).toBe('loading');
    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(result.current.places).toEqual([place]);
    expect(fetchExplorePlaces).toHaveBeenCalledWith('coffee shop', AREA);
  });

  it('reports an empty result', async () => {
    vi.mocked(fetchExplorePlaces).mockResolvedValue([]);
    const { result } = renderExplore();

    act(() => result.current.handleChange('coffee'));
    act(() => result.current.submit());

    await waitFor(() => expect(result.current.status).toBe('empty'));
  });

  it('keeps the results while the input is edited', async () => {
    vi.mocked(fetchExplorePlaces).mockResolvedValue([place]);
    const { result } = renderExplore();

    act(() => result.current.handleChange('coffee'));
    act(() => result.current.submit());
    await waitFor(() => expect(result.current.status).toBe('ready'));
    act(() => result.current.handleChange(''));

    expect(result.current.status).toBe('ready');
    expect(result.current.isActive).toBe(true);
  });

  it('clears the selected place on back and on a new search', async () => {
    vi.mocked(fetchExplorePlaces).mockResolvedValue([place]);
    const { result } = renderExplore();

    act(() => result.current.handleChange('coffee'));
    act(() => result.current.submit());
    await waitFor(() => expect(result.current.status).toBe('ready'));

    act(() => result.current.select('abc'));
    expect(result.current.selectedId).toBe('abc');
    act(() => result.current.back());
    expect(result.current.selectedId).toBeNull();

    act(() => result.current.handleChange('tea'));
    act(() => result.current.submit());
    await waitFor(() => expect(result.current.status).toBe('ready'));
    act(() => result.current.select('abc'));
    act(() => result.current.handleChange('cake'));
    act(() => result.current.submit());
    expect(result.current.selectedId).toBeNull();
  });

  it('runs a failed search again when the same search is submitted', async () => {
    vi.mocked(fetchExplorePlaces).mockRejectedValueOnce(new Error('x'));
    const { result } = renderExplore();

    act(() => result.current.handleChange('coffee'));
    act(() => result.current.submit());
    await waitFor(() => expect(result.current.status).toBe('error'));

    vi.mocked(fetchExplorePlaces).mockResolvedValue([place]);
    act(() => result.current.submit());

    await waitFor(() => expect(result.current.status).toBe('ready'));
  });

  it('goes back to the categories and clears the input', async () => {
    vi.mocked(fetchExplorePlaces).mockResolvedValue([place]);
    const { result } = renderExplore();

    act(() => result.current.handleChange('coffee'));
    act(() => result.current.submit());
    await waitFor(() => expect(result.current.status).toBe('ready'));
    act(() => result.current.back());

    expect(result.current.status).toBe('idle');
    expect(result.current.draft).toBe('');
  });

  it('reports an error and can retry', async () => {
    vi.mocked(fetchExplorePlaces).mockRejectedValueOnce(new Error('x'));
    const { result } = renderExplore();

    act(() => result.current.handleChange('coffee'));
    act(() => result.current.submit());
    await waitFor(() => expect(result.current.status).toBe('error'));

    vi.mocked(fetchExplorePlaces).mockResolvedValue([place]);
    act(() => result.current.retry());

    await waitFor(() => expect(result.current.status).toBe('ready'));
  });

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
