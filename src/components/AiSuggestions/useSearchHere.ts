import type { useAiSuggestions } from './useAiSuggestions.ts';
import type { useExplorePlaces } from './useExplorePlaces.ts';

type Explore = ReturnType<typeof useExplorePlaces>;
type Suggestions = ReturnType<typeof useAiSuggestions>;

export const useSearchHere = (explore: Explore, suggestions: Suggestions) => {
  const isExploring = explore.isActive;

  return {
    hasMoved: isExploring ? explore.hasMoved : suggestions.hasMoved,
    searchHere: isExploring ? explore.searchHere : suggestions.search,
    isLoading: isExploring
      ? explore.status === 'loading'
      : suggestions.status === 'loading',
  };
};
