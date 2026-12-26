import type { ComponentType } from 'react';
import type {
  CategoryTile,
  SuggestionCategory,
} from '../../../../types/suggestionCategory.ts';
import {
  Body,
  ErrorMessage,
  PrimaryButton,
  SecondaryButton,
  Skeleton,
} from '../../../ui/index.ts';
import type { SuggestionsStatus } from '../../useAiSuggestions.ts';
import { CategoryList } from '../CategoryList/index.tsx';
import {
  ERROR_MESSAGE,
  IDEAS_BUTTON_LABEL,
  IDLE_HINT,
  LOADING_HINT,
  SKELETON_ROWS,
} from './constants.ts';

interface SuggestionsViewProps {
  categories: CategoryTile[];
  onSelectCategory: (category: SuggestionCategory) => void;
  onSearch: () => void;
  onRetry: () => void;
}

interface SuggestionsBodyProps extends SuggestionsViewProps {
  status: SuggestionsStatus;
}

const IdleView = ({ onSearch }: SuggestionsViewProps) => (
  <>
    <Body text={IDLE_HINT} size="sm" isMuted />
    <PrimaryButton text={IDEAS_BUTTON_LABEL} size="sm" onClick={onSearch} />
  </>
);

const LoadingView = () => (
  <>
    <Body text={LOADING_HINT} size="sm" isMuted />
    <Skeleton size="card" rows={SKELETON_ROWS} columns={2} />
  </>
);

const ErrorView = ({ onRetry }: SuggestionsViewProps) => (
  <>
    <ErrorMessage type="error" message={ERROR_MESSAGE} />
    <SecondaryButton text="Try again" size="sm" onClick={onRetry} />
  </>
);

const ReadyView = ({ categories, onSelectCategory }: SuggestionsViewProps) => (
  <CategoryList categories={categories} onSelect={onSelectCategory} />
);

const SUGGESTIONS_VIEWS: Record<
  SuggestionsStatus,
  ComponentType<SuggestionsViewProps>
> = {
  idle: IdleView,
  loading: LoadingView,
  error: ErrorView,
  ready: ReadyView,
};

export const SuggestionsBody = ({
  categories,
  status,
  onSelectCategory,
  onSearch,
  onRetry,
}: SuggestionsBodyProps) => {
  const SuggestionsView = SUGGESTIONS_VIEWS[status];

  return (
    <SuggestionsView
      categories={categories}
      onSelectCategory={onSelectCategory}
      onSearch={onSearch}
      onRetry={onRetry}
    />
  );
};
