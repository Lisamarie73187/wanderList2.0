import type { ExploreResult } from '../../../types/exploreResult.ts';
import type { CategoryTile } from '../../../types/suggestionCategory.ts';
import type { SuggestionsStatus } from '../useAiSuggestions.ts';
import type { useExplorePlaces } from '../useExplorePlaces.ts';
import { ExploreResults } from './ExploreResults/index.tsx';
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
  onRetry: () => void;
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
  onRetry,
}: SuggestionsPanelProps) => (
  <div className="suggestions-panel" id={id}>
    {explore.isActive ? (
      <ExploreResults
        places={explore.places}
        selectedId={selectedPreviewId}
        addedIds={addedIds}
        onSelect={onSelectPreview}
        onAdd={onAdd}
        reasonById={explore.reasonById}
        status={explore.status}
        onRetry={explore.retry}
      />
    ) : (
      <SuggestionsBody
        categories={categories}
        status={status}
        onSelectCategory={explore.searchCategory}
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
