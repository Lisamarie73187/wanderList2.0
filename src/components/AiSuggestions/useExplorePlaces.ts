import { skipToken, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { queryKeys } from '../../hooks/queryKeys.ts';
import { fetchExplorePlaces } from '../../services/explorePlaces.ts';
import type { ExploreResult } from '../../types/exploreResult.ts';
import type { MapArea } from '../../types/mapArea.ts';
import { isSameArea } from '../../utils/isSameArea.ts';
import { MIN_QUERY_LENGTH } from '../../utils/parseExploreRequest.ts';
import { snapMapArea } from '../../utils/snapMapArea.ts';

const NO_PLACES: ExploreResult[] = [];

export type ExploreStatus = 'idle' | 'loading' | 'error' | 'empty' | 'ready';

interface ExploreSearch {
  query: string;
  area: MapArea;
}

const getStatus = (
  hasSearched: boolean,
  isError: boolean,
  places: ExploreResult[] | undefined,
): ExploreStatus => {
  if (!hasSearched) {
    return 'idle';
  }
  if (isError) {
    return 'error';
  }
  if (!places) {
    return 'loading';
  }

  return places.length === 0 ? 'empty' : 'ready';
};

export const useExplorePlaces = (area: MapArea | null) => {
  const [draft, setDraft] = useState('');
  const [search, setSearch] = useState<ExploreSearch | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const trimmedDraft = draft.trim();
  const canSubmit = area !== null && trimmedDraft.length >= MIN_QUERY_LENGTH;

  const { data, isError, refetch } = useQuery({
    queryKey: queryKeys.explorePlaces(
      search?.query ?? null,
      search?.area ?? null,
    ),
    queryFn: search
      ? () => fetchExplorePlaces(search.query, search.area)
      : skipToken,
    retry: false,
    staleTime: Infinity,
  });

  const handleChange = (value: string) => {
    setDraft(value);
  };

  const startSearch = (next: ExploreSearch) => {
    const isRepeat =
      search !== null &&
      search.query === next.query &&
      isSameArea(search.area, next.area);

    setSelectedId(null);

    if (isRepeat && isError) {
      void refetch();
      return;
    }

    setSearch(next);
  };

  const submit = () => {
    if (area && canSubmit) {
      startSearch({ query: trimmedDraft, area: snapMapArea(area) });
    }
  };

  const searchHere = () => {
    if (area && search) {
      startSearch({ query: search.query, area: snapMapArea(area) });
    }
  };

  const back = () => {
    setDraft('');
    setSearch(null);
    setSelectedId(null);
  };

  const clearSelection = () => setSelectedId(null);

  const hasMoved =
    area !== null && search !== null && !isSameArea(area, search.area);

  const retry = () => {
    void refetch();
  };

  return {
    draft,
    canSubmit,
    places: data ?? NO_PLACES,
    status: getStatus(search !== null, isError, data),
    handleChange,
    isActive: search !== null,
    selectedId,
    select: setSelectedId,
    clearSelection,
    hasMoved,
    submit,
    searchHere,
    back,
    retry,
  };
};
