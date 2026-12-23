import type { SuggestionCategory } from '../../../../types/suggestionCategory.ts';
import {
  Body,
  ErrorMessage,
  SecondaryButton,
  Skeleton,
} from '../../../ui/index.ts';
import type { SuggestionsStatus } from '../../useAiSuggestions.ts';
import { CategoryList } from '../CategoryList/index.tsx';

const IDLE_HINT = 'Move the map to an area, then press Search here.';
const LOADING_HINT = 'Finding ideas for this area…';
const ERROR_MESSAGE = 'We couldn’t get suggestions right now.';
const SKELETON_ROWS = 4;

interface SuggestionsBodyProps {
  categories: SuggestionCategory[];
  status: SuggestionsStatus;
  onRetry: () => void;
}

export const SuggestionsBody = ({
  categories,
  status,
  onRetry,
}: SuggestionsBodyProps) => {
  if (status === 'idle') {
    return <Body text={IDLE_HINT} size="sm" isMuted />;
  }

  if (status === 'loading') {
    return (
      <>
        <Body text={LOADING_HINT} size="sm" isMuted />
        <Skeleton size="card" rows={SKELETON_ROWS} />
      </>
    );
  }

  if (status === 'error') {
    return (
      <>
        <ErrorMessage type="error" message={ERROR_MESSAGE} />
        <SecondaryButton text="Try again" size="sm" onClick={onRetry} />
      </>
    );
  }

  return <CategoryList categories={categories} />;
};
