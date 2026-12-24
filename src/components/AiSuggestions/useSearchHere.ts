import type { useAiSuggestions } from './useAiSuggestions.ts';
import type { useExplorePlaces } from './useExplorePlaces.ts';

type Suggestions = ReturnType<typeof useAiSuggestions>;
type Explore = ReturnType<typeof useExplorePlaces>;

export const useSearchHere = (suggestions: Suggestions, explore: Explore) => {
  const isExploring = explore.isActive;
  const hasMoved = isExploring ? explore.hasMoved : suggestions.hasMoved;
  const searchHere = isExploring ? explore.searchHere : suggestions.search;
  const isLoading = isExploring
    ? explore.status === 'loading'
    : suggestions.status === 'loading';

  return { hasMoved, searchHere, isLoading };
};
