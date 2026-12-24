import type { ComponentType } from 'react';
import type { SuggestionCategory } from '../../../../types/suggestionCategory.ts';
import {
  Body,
  ErrorMessage,
  SecondaryButton,
  Skeleton,
} from '../../../ui/index.ts';
import type { SuggestionsStatus } from '../../useAiSuggestions.ts';
import { CategoryList } from '../CategoryList/index.tsx';
import {
  ERROR_MESSAGE,
  IDLE_HINT,
  LOADING_HINT,
  SKELETON_ROWS,
} from './constants.ts';

interface SuggestionsViewProps {
  categories: SuggestionCategory[];
  onRetry: () => void;
}

interface SuggestionsBodyProps extends SuggestionsViewProps {
  status: SuggestionsStatus;
}

const IdleView = () => <Body text={IDLE_HINT} size="sm" isMuted />;

const LoadingView = () => (
  <>
    <Body text={LOADING_HINT} size="sm" isMuted />
    <Skeleton size="card" rows={SKELETON_ROWS} />
  </>
);

const ErrorView = ({ onRetry }: SuggestionsViewProps) => (
  <>
    <ErrorMessage type="error" message={ERROR_MESSAGE} />
    <SecondaryButton text="Try again" size="sm" onClick={onRetry} />
  </>
);

const ReadyView = ({ categories }: SuggestionsViewProps) => (
  <CategoryList categories={categories} />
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
  onRetry,
}: SuggestionsBodyProps) => {
  const SuggestionsView = SUGGESTIONS_VIEWS[status];

  return <SuggestionsView categories={categories} onRetry={onRetry} />;
};
