import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchExplorePlaces } from '../../services/explorePlaces.ts';
import { fetchSuggestionCategories } from '../../services/suggestionCategories.ts';
import { createQueryWrapper } from '../../test/createQueryWrapper.tsx';
import type { MapArea } from '../../types/mapArea.ts';
import { useExploreMap } from './useExploreMap.ts';

vi.mock('../../services/suggestionCategories.ts', () => ({
  fetchSuggestionCategories: vi.fn(),
}));
vi.mock('../../services/explorePlaces.ts', () => ({
  fetchExplorePlaces: vi.fn(),
}));
vi.mock('../../services/placeReasons.ts', () => ({
  fetchPlaceReasons: vi.fn(),
}));

const cityArea: MapArea = { north: 33, south: 32.6, east: -117, west: -117.4 };
const hugeArea: MapArea = { north: 40, south: 30, east: -110, west: -120 };

const renderExploreMap = () =>
  renderHook(({ area }) => useExploreMap(area), {
    wrapper: createQueryWrapper(),
    initialProps: { area: cityArea },
  });

beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(fetchSuggestionCategories).mockResolvedValue([]);
  vi.mocked(fetchExplorePlaces).mockResolvedValue([]);
});

describe('useExploreMap', () => {
  it('starts open', () => {
    const { result } = renderExploreMap();

    expect(result.current.panel.isOpen).toBe(true);
  });

  it('closes when the user closes it', () => {
    const { result } = renderExploreMap();

    act(() => result.current.panel.close());

    expect(result.current.panel.isOpen).toBe(false);
  });

  it('stays open when the map is zoomed out too far', () => {
    const { result, rerender } = renderExploreMap();

    rerender({ area: hugeArea });

    expect(result.current.panel.isOpen).toBe(true);
    expect(result.current.suggestions.canSearch).toBe(false);
  });

  it('shows no pins while the map is zoomed out too far', () => {
    const { result, rerender } = renderExploreMap();

    rerender({ area: hugeArea });

    expect(result.current.previewPins).toEqual([]);
  });
});
