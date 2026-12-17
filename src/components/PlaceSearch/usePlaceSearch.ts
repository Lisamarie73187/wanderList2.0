import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { fetchSuggestions } from '../../services/placeSearch.ts';
import type { Coordinate } from '../../types/coordinate.ts';
import type { PlaceSuggestion } from '../../types/placeSuggestion.ts';
import { DEBOUNCE_MS, MIN_QUERY_LENGTH } from './constants.ts';
import type { SearchStatus } from './types.ts';

type FetchStatus = 'loading' | 'ready' | 'error';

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
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([]);
  const [fetchStatus, setFetchStatus] = useState<FetchStatus>('ready');
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isListOpen, setIsListOpen] = useState(true);
  const sessionTokenRef = useRef<string | null>(null);

  const trimmedQuery = query.trim();
  const canSearch = trimmedQuery.length >= MIN_QUERY_LENGTH;
  const biasLat = bias?.lat;
  const biasLng = bias?.lng;

  useEffect(() => {
    if (!canSearch) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => {
      sessionTokenRef.current ??= crypto.randomUUID();
      setFetchStatus('loading');

      fetchSuggestions({
        query: trimmedQuery,
        sessionToken: sessionTokenRef.current,
        bias:
          biasLat === undefined || biasLng === undefined
            ? null
            : { lat: biasLat, lng: biasLng },
        signal: controller.signal,
      })
        .then((results) => {
          setSuggestions(results);
          setActiveIndex(-1);
          setFetchStatus('ready');
        })
        .catch(() => {
          if (!controller.signal.aborted) {
            setFetchStatus('error');
          }
        });
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [trimmedQuery, canSearch, biasLat, biasLng]);

  const status = getSearchStatus(canSearch, fetchStatus, suggestions.length);
  const isOpen = status !== 'idle' && isListOpen;
  const listSize = isOpen && status === 'ready' ? suggestions.length : 0;
  const activeSuggestion = suggestions[activeIndex];

  const handleChange = (value: string) => {
    setQuery(value);
    setIsListOpen(true);
    setActiveIndex(-1);

    if (value.trim() === '') {
      sessionTokenRef.current = null;
    }
  };

  const handlePick = (suggestion: PlaceSuggestion) => {
    const sessionToken = sessionTokenRef.current;

    sessionTokenRef.current = null;
    setQuery('');
    setSuggestions([]);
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
