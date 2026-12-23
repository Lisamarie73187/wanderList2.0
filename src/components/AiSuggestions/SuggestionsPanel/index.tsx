import type { SuggestionCategory } from '../../../types/suggestionCategory.ts';
import { PrimaryButton } from '../../ui/index.ts';
import type { SuggestionsStatus } from '../useAiSuggestions.ts';
import './SuggestionsPanel.css';
import { SuggestionsBody } from './SuggestionsBody/index.tsx';

interface SuggestionsPanelProps {
  id: string;
  categories: SuggestionCategory[];
  status: SuggestionsStatus;
  onSearch: () => void;
  onRetry: () => void;
}

export const SuggestionsPanel = ({
  id,
  categories,
  status,
  onSearch,
  onRetry,
}: SuggestionsPanelProps) => (
  <div className="suggestions-panel" id={id}>
    <PrimaryButton
      text="Search here"
      size="sm"
      onClick={onSearch}
      isLoading={status === 'loading'}
    />
    <SuggestionsBody
      categories={categories}
      status={status}
      onRetry={onRetry}
    />
  </div>
);
