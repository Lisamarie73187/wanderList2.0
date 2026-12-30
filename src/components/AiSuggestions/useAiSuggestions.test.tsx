import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchSuggestionCategories } from '../../services/suggestionCategories.ts';
import { createQueryWrapper } from '../../test/createQueryWrapper.tsx';
import type { MapArea } from '../../types/mapArea.ts';
import { useAiSuggestions } from './useAiSuggestions.ts';

vi.mock('../../services/suggestionCategories.ts', () => ({
  fetchSuggestionCategories: vi.fn(),
}));

const cityArea: MapArea = {
  north: 33,
  south: 32.6,
  east: -117,
  west: -117.4,
};
const hugeArea: MapArea = { north: 40, south: 30, east: -110, west: -120 };
const categories = [
  { label: 'Beaches', query: 'beaches in San Diego', photoSrc: null },
];

const renderSuggestions = (area: MapArea | null) =>
  renderHook(() => useAiSuggestions(area), {
    wrapper: createQueryWrapper(),
  });

beforeEach(() => {
  vi.resetAllMocks();
});

describe('useAiSuggestions', () => {
  it('does nothing until search is called', () => {
    const { result } = renderSuggestions(cityArea);

    expect(result.current.status).toBe('idle');
    expect(fetchSuggestionCategories).not.toHaveBeenCalled();
  });

  it('loads categories for the visible area on search', async () => {
    vi.mocked(fetchSuggestionCategories).mockResolvedValue(categories);
    const { result } = renderSuggestions(cityArea);

    act(() => result.current.search());

    expect(result.current.status).toBe('loading');
    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(result.current.categories).toEqual(categories);
    expect(fetchSuggestionCategories).toHaveBeenCalledWith(cityArea);
  });

  it('cannot search before the map has reported an area', () => {
    const { result } = renderSuggestions(null);

    act(() => result.current.search());

    expect(result.current.canSearch).toBe(false);
    expect(fetchSuggestionCategories).not.toHaveBeenCalled();
  });

  it('flags a zoomed-out view and does not call the server', () => {
    const { result } = renderSuggestions(hugeArea);

    act(() => result.current.search());

    expect(result.current.canSearch).toBe(false);
    expect(result.current.status).toBe('idle');
    expect(fetchSuggestionCategories).not.toHaveBeenCalled();
  });

  it('reports an error and can retry', async () => {
    vi.mocked(fetchSuggestionCategories).mockRejectedValueOnce(new Error('x'));
    const { result } = renderSuggestions(cityArea);

    act(() => result.current.search());
    await waitFor(() => expect(result.current.status).toBe('error'));

    vi.mocked(fetchSuggestionCategories).mockResolvedValue(categories);
    act(() => result.current.retry());

    await waitFor(() => expect(result.current.status).toBe('ready'));
  });

  it('reuses the cached result for the same area', async () => {
    vi.mocked(fetchSuggestionCategories).mockResolvedValue(categories);
    const { result } = renderSuggestions(cityArea);

    act(() => result.current.search());
    await waitFor(() => expect(result.current.status).toBe('ready'));
    act(() => result.current.search());

    expect(fetchSuggestionCategories).toHaveBeenCalledTimes(1);
  });

  it('notices when the map has moved since the last search', async () => {
    vi.mocked(fetchSuggestionCategories).mockResolvedValue(categories);
    const panned: MapArea = { ...cityArea, east: -116.5, west: -116.9 };
    const { result, rerender } = renderHook(
      ({ area }) => useAiSuggestions(area),
      { wrapper: createQueryWrapper(), initialProps: { area: cityArea } },
    );

    act(() => result.current.search());
    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(result.current.hasMoved).toBe(false);

    rerender({ area: panned });

    expect(result.current.hasMoved).toBe(true);
  });

  it('treats a small pan as the same area', async () => {
    vi.mocked(fetchSuggestionCategories).mockResolvedValue(categories);
    const nudged: MapArea = { ...cityArea, east: -116.9, west: -117.3 };
    const { result, rerender } = renderHook(
      ({ area }) => useAiSuggestions(area),
      { wrapper: createQueryWrapper(), initialProps: { area: cityArea } },
    );

    act(() => result.current.search());
    await waitFor(() => expect(result.current.status).toBe('ready'));
    rerender({ area: nudged });

    expect(result.current.hasMoved).toBe(false);
  });

  it('keeps the categories when the map moves', async () => {
    vi.mocked(fetchSuggestionCategories).mockResolvedValue(categories);
    const panned: MapArea = { ...cityArea, east: -116.5, west: -116.9 };
    const { result, rerender } = renderHook(
      ({ area }) => useAiSuggestions(area),
      { wrapper: createQueryWrapper(), initialProps: { area: cityArea } },
    );

    act(() => result.current.search());
    await waitFor(() => expect(result.current.status).toBe('ready'));

    rerender({ area: panned });

    expect(result.current.status).toBe('ready');
    expect(result.current.categories).toEqual(categories);
    expect(fetchSuggestionCategories).toHaveBeenCalledTimes(1);
  });

  it('asks again for the new area after the map moves', async () => {
    vi.mocked(fetchSuggestionCategories).mockResolvedValue(categories);
    const panned: MapArea = { ...cityArea, east: -116.5, west: -116.9 };
    const { result, rerender } = renderHook(
      ({ area }) => useAiSuggestions(area),
      { wrapper: createQueryWrapper(), initialProps: { area: cityArea } },
    );

    act(() => result.current.search());
    await waitFor(() => expect(result.current.status).toBe('ready'));
    rerender({ area: panned });
    act(() => result.current.search());

    await waitFor(() => expect(result.current.status).toBe('ready'));
    expect(fetchSuggestionCategories).toHaveBeenCalledTimes(2);
    expect(result.current.hasMoved).toBe(false);
  });
});
