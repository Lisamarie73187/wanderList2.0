import type { ExploreResult } from '../../../types/exploreResult.ts';
import type { CategoryTile } from '../../../types/suggestionCategory.ts';
import type { SuggestionsStatus } from '../useAiSuggestions.ts';
import type { useExplorePlaces } from '../useExplorePlaces.ts';
import { ExploreResults } from './ExploreResults/index.tsx';
import { SearchHereButton } from './SearchHereButton/index.tsx';
import { ExploreToolbar } from './ExploreToolbar/index.tsx';
import { SuggestionsBody } from './SuggestionsBody/index.tsx';
import './SuggestionsPanel.css';

interface SuggestionsPanelProps {
  id: string;
  explore: ReturnType<typeof useExplorePlaces>;
  selectedPreviewId: string | null;
  onSelectPreview: (id: string) => void;
  addedIds: Set<string>;
  onAdd: (place: ExploreResult) => void;
  categories: CategoryTile[];
  status: SuggestionsStatus;
  onSearch: () => void;
  onRetry: () => void;
  hasMoved: boolean;
  isSearchingHere: boolean;
  onSearchHere: () => void;
}

export const SuggestionsPanel = ({
  id,
  explore,
  selectedPreviewId,
  onSelectPreview,
  addedIds,
  onAdd,
  categories,
  status,
  onSearch,
  onRetry,
  hasMoved,
  isSearchingHere,
  onSearchHere,
}: SuggestionsPanelProps) => (
  <div className="suggestions-panel" id={id}>
    {hasMoved && (
      <SearchHereButton isLoading={isSearchingHere} onClick={onSearchHere} />
    )}
    {explore.isActive ? (
      <ExploreResults
        places={explore.places}
        selectedId={selectedPreviewId}
        addedIds={addedIds}
        onSelect={onSelectPreview}
        onAdd={onAdd}
        reasonById={explore.reasonById}
        areReasonsLoading={explore.areReasonsLoading}
        status={explore.status}
        onRetry={explore.retry}
      />
    ) : (
      <SuggestionsBody
        categories={categories}
        status={status}
        onSelectCategory={explore.searchCategory}
        onSearch={onSearch}
        onRetry={onRetry}
      />
    )}
    <ExploreToolbar
      isExploring={explore.isActive}
      draft={explore.draft}
      canSubmit={explore.canSubmit}
      onChange={explore.handleChange}
      onSubmit={explore.submit}
      onBack={explore.back}
    />
  </div>
);
