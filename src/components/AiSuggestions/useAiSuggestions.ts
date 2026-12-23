import { skipToken, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { queryKeys } from '../../hooks/queryKeys.ts';
import { fetchSuggestionCategories } from '../../services/suggestionCategories.ts';
import type { MapArea } from '../../types/mapArea.ts';
import type { SuggestionCategory } from '../../types/suggestionCategory.ts';
import { isAreaTooLarge } from '../../utils/isAreaTooLarge.ts';
import { roundMapArea } from '../../utils/roundMapArea.ts';

export type SuggestionsStatus = 'idle' | 'loading' | 'error' | 'ready';

const NO_CATEGORIES: SuggestionCategory[] = [];

const getStatus = (
  hasSearched: boolean,
  isError: boolean,
  hasData: boolean,
): SuggestionsStatus => {
  if (!hasSearched) {
    return 'idle';
  }
  if (isError) {
    return 'error';
  }

  return hasData ? 'ready' : 'loading';
};

export const useAiSuggestions = (area: MapArea | null) => {
  const [searchedArea, setSearchedArea] = useState<MapArea | null>(null);

  const { data, isError, refetch } = useQuery({
    queryKey: queryKeys.suggestionCategories(
      searchedArea ? roundMapArea(searchedArea) : null,
    ),
    queryFn: searchedArea
      ? () => fetchSuggestionCategories(searchedArea)
      : skipToken,
    retry: false,
    staleTime: Infinity,
  });

  const isTooLarge = area ? isAreaTooLarge(area) : false;
  const canSearch = area !== null && !isTooLarge;

  const search = () => {
    if (area && canSearch) {
      setSearchedArea(area);
    }
  };

  const retry = () => {
    void refetch();
  };

  return {
    categories: data ?? NO_CATEGORIES,
    status: getStatus(searchedArea !== null, isError, data !== undefined),
    canSearch,
    search,
    retry,
  };
};
