import { describe, expect, it, vi } from 'vitest';
import type { useAiSuggestions } from './useAiSuggestions.ts';
import type { useExplorePlaces } from './useExplorePlaces.ts';
import { useSearchHere } from './useSearchHere.ts';

type Explore = ReturnType<typeof useExplorePlaces>;
type Suggestions = ReturnType<typeof useAiSuggestions>;

const buildExplore = (overrides: Partial<Explore>): Explore =>
  ({
    isActive: true,
    hasMoved: true,
    status: 'ready',
    searchHere: vi.fn(),
    ...overrides,
  }) as Explore;

const buildSuggestions = (overrides: Partial<Suggestions>): Suggestions =>
  ({
    hasMoved: true,
    status: 'ready',
    search: vi.fn(),
    ...overrides,
  }) as Suggestions;

describe('useSearchHere on the results list', () => {
  it('shows the map button when the map moved', () => {
    const result = useSearchHere(buildExplore({}), buildSuggestions({}));

    expect(result.hasMoved).toBe(true);
  });

  it('hides it when the map has not moved', () => {
    const result = useSearchHere(
      buildExplore({ hasMoved: false }),
      buildSuggestions({ hasMoved: true }),
    );

    expect(result.hasMoved).toBe(false);
  });

  it('shows a spinner only while the search is loading', () => {
    const loading = useSearchHere(
      buildExplore({ status: 'loading' }),
      buildSuggestions({}),
    );

    expect(loading.isLoading).toBe(true);
    expect(
      useSearchHere(buildExplore({}), buildSuggestions({})).isLoading,
    ).toBe(false);
  });

  it('searches again through the explore search', () => {
    const searchHere = vi.fn();
    const search = vi.fn();

    useSearchHere(
      buildExplore({ searchHere }),
      buildSuggestions({ search }),
    ).searchHere();

    expect(searchHere).toHaveBeenCalledTimes(1);
    expect(search).not.toHaveBeenCalled();
  });
});

describe('useSearchHere on the categories view', () => {
  it('shows the map button when the map moved after getting categories', () => {
    const result = useSearchHere(
      buildExplore({ isActive: false, hasMoved: false }),
      buildSuggestions({ hasMoved: true }),
    );

    expect(result.hasMoved).toBe(true);
  });

  it('hides it when no categories were requested yet', () => {
    const result = useSearchHere(
      buildExplore({ isActive: false }),
      buildSuggestions({ hasMoved: false, status: 'idle' }),
    );

    expect(result.hasMoved).toBe(false);
  });

  it('refreshes the categories and shows their loading state', () => {
    const search = vi.fn();
    const result = useSearchHere(
      buildExplore({ isActive: false }),
      buildSuggestions({ search, status: 'loading' }),
    );

    result.searchHere();

    expect(search).toHaveBeenCalledTimes(1);
    expect(result.isLoading).toBe(true);
  });
});
