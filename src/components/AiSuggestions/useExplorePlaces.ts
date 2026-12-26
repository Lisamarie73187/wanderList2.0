import { skipToken, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { queryKeys } from '../../hooks/queryKeys.ts';
import { fetchExplorePlaces } from '../../services/explorePlaces.ts';
import { fetchPlaceReasons } from '../../services/placeReasons.ts';
import type { ExploreResult } from '../../types/exploreResult.ts';
import type { MapArea } from '../../types/mapArea.ts';
import type { SuggestionCategory } from '../../types/suggestionCategory.ts';
import { isSameArea } from '../../utils/isSameArea.ts';
import { MIN_QUERY_LENGTH } from '../../utils/parseExploreRequest.ts';
import { snapMapArea } from '../../utils/snapMapArea.ts';

const NO_PLACES: ExploreResult[] = [];
const NO_REASONS: Record<string, string> = {};

export type ExploreStatus = 'idle' | 'loading' | 'error' | 'empty' | 'ready';

interface ExploreSearch {
  query: string;
  area: MapArea;
  categoryLabel: string | null;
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

  const places = data ?? NO_PLACES;
  const categoryLabel = search?.categoryLabel ?? null;
  const { data: reasonList } = useQuery({
    queryKey: queryKeys.placeReasons(
      categoryLabel,
      places.map(({ googlePlaceId }) => googlePlaceId),
    ),
    queryFn:
      categoryLabel && places.length > 0
        ? () => fetchPlaceReasons(categoryLabel, places)
        : skipToken,
    retry: false,
    staleTime: Infinity,
  });
  const reasons = reasonList
    ? Object.fromEntries(reasonList.map(({ id, reason }) => [id, reason]))
    : NO_REASONS;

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
      startSearch({
        query: trimmedDraft,
        area: snapMapArea(area),
        categoryLabel: null,
      });
    }
  };

  const searchHere = () => {
    if (area && search) {
      startSearch({
        query: search.query,
        area: snapMapArea(area),
        categoryLabel: search.categoryLabel,
      });
    }
  };

  const searchCategory = (category: SuggestionCategory) => {
    if (area) {
      setDraft(category.label);
      startSearch({
        query: category.query,
        area: snapMapArea(area),
        categoryLabel: category.label,
      });
    }
  };

  const back = () => {
    setDraft('');
    setSearch(null);
    setSelectedId(null);
  };

  const clearSelection = () => setSelectedId(null);

  const hasMoved =
    area !== null &&
    search !== null &&
    !isSameArea(snapMapArea(area), search.area);

  const refreshIfMoved = () => {
    if (hasMoved) {
      searchHere();
    }
  };

  const retry = () => {
    void refetch();
  };

  return {
    draft,
    canSubmit,
    places,
    status: getStatus(search !== null, isError, data),
    handleChange,
    isActive: search !== null,
    selectedId,
    select: setSelectedId,
    clearSelection,
    hasMoved,
    reasonById: reasons,
    submit,
    searchHere,
    refreshIfMoved,
    searchCategory,
    back,
    retry,
  };
};
