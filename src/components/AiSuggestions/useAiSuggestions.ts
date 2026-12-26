import { skipToken, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { queryKeys } from '../../hooks/queryKeys.ts';
import { fetchSuggestionCategories } from '../../services/suggestionCategories.ts';
import type { MapArea } from '../../types/mapArea.ts';
import type { CategoryTile } from '../../types/suggestionCategory.ts';
import { isAreaTooLarge } from '../../utils/isAreaTooLarge.ts';
import { isSameArea } from '../../utils/isSameArea.ts';
import { snapMapArea } from '../../utils/snapMapArea.ts';

export type SuggestionsStatus = 'idle' | 'loading' | 'error' | 'ready';

const NO_CATEGORIES: CategoryTile[] = [];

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
    queryKey: queryKeys.suggestionCategories(searchedArea),
    queryFn: searchedArea
      ? () => fetchSuggestionCategories(searchedArea)
      : skipToken,
    retry: false,
    staleTime: Infinity,
  });

  const canSearch = area !== null && !isAreaTooLarge(area);
  const hasMoved =
    area !== null &&
    searchedArea !== null &&
    !isSameArea(snapMapArea(area), searchedArea);

  const search = () => {
    if (area && canSearch) {
      setSearchedArea(snapMapArea(area));
    }
  };

  const retry = () => {
    void refetch();
  };

  const status = getStatus(searchedArea !== null, isError, data !== undefined);

  return {
    categories: data ?? NO_CATEGORIES,
    status,
    canSearch,
    hasMoved,
    search,
    retry,
  };
};
