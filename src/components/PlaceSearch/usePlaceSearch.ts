import { useQuery } from '@tanstack/react-query';
import { useRef, useState, type KeyboardEvent } from 'react';
import { queryKeys } from '../../hooks/queryKeys.ts';
import { useDebouncedValue } from '../../hooks/useDebouncedValue.ts';
import { fetchSuggestions } from '../../services/placeSearch.ts';
import type { Coordinate } from '../../types/coordinate.ts';
import type { PlaceSuggestion } from '../../types/placeSuggestion.ts';
import { DEBOUNCE_MS, MIN_QUERY_LENGTH } from './constants.ts';
import type { SearchStatus } from './types.ts';

type FetchStatus = 'loading' | 'ready' | 'error';

const NO_SUGGESTIONS: PlaceSuggestion[] = [];

const getFetchStatus = (isError: boolean, isSettled: boolean): FetchStatus => {
  if (isError) {
    return 'error';
  }

  return isSettled ? 'ready' : 'loading';
};

const getSearchStatus = (
  canSearch: boolean,
  fetchStatus: FetchStatus,
  suggestionCount: number,
): SearchStatus => {
  if (!canSearch) {
    return 'idle';
  }
  if (fetchStatus === 'ready' && suggestionCount === 0) {
    return 'empty';
  }

  return fetchStatus;
};

export type PickHandler = (
  suggestion: PlaceSuggestion,
  sessionToken: string,
) => void;

export const usePlaceSearch = (
  bias: Coordinate | null,
  onPick: PickHandler,
) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isListOpen, setIsListOpen] = useState(true);
  const sessionTokenRef = useRef<string | null>(null);

  const trimmedQuery = query.trim();
  const debouncedQuery = useDebouncedValue(trimmedQuery, DEBOUNCE_MS);
  const canSearch = trimmedQuery.length >= MIN_QUERY_LENGTH;
  const isQueryReady = canSearch && debouncedQuery === trimmedQuery;

  const { data, isError } = useQuery({
    queryKey: queryKeys.placeSearch(debouncedQuery, bias?.lat, bias?.lng),
    queryFn: ({ signal }) =>
      fetchSuggestions({
        query: debouncedQuery,
        sessionToken: sessionTokenRef.current ?? crypto.randomUUID(),
        bias,
        signal,
      }),
    enabled: isQueryReady,
  });

  const suggestions = canSearch ? (data ?? NO_SUGGESTIONS) : NO_SUGGESTIONS;
  const fetchStatus = getFetchStatus(
    isError,
    isQueryReady && data !== undefined,
  );

  const status = getSearchStatus(canSearch, fetchStatus, suggestions.length);
  const isOpen = status !== 'idle' && isListOpen;
  const listSize = isOpen && status === 'ready' ? suggestions.length : 0;
  const activeSuggestion = suggestions[activeIndex];

  const handleChange = (value: string) => {
    setQuery(value);
    setIsListOpen(true);
    setActiveIndex(-1);
    sessionTokenRef.current =
      value.trim() === ''
        ? null
        : (sessionTokenRef.current ?? crypto.randomUUID());
  };

  const handlePick = (suggestion: PlaceSuggestion) => {
    const sessionToken = sessionTokenRef.current;

    sessionTokenRef.current = null;
    setQuery('');
    setActiveIndex(-1);

    if (sessionToken) {
      onPick(suggestion, sessionToken);
    }
  };

  const keyHandlers: Record<string, () => void> = {
    ArrowDown: () => listSize > 0 && setActiveIndex((i) => (i + 1) % listSize),
    ArrowUp: () =>
      listSize > 0 && setActiveIndex((i) => (i <= 0 ? listSize - 1 : i - 1)),
    Enter: () =>
      activeSuggestion && listSize > 0 && handlePick(activeSuggestion),
    Escape: () => setIsListOpen(false),
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const keyHandler = keyHandlers[event.key];

    if (keyHandler) {
      event.preventDefault();
      keyHandler();
    }
  };

  return {
    query,
    status,
    suggestions,
    activeIndex,
    isOpen,
    handleChange,
    handleKeyDown,
    handlePick,
  };
};
