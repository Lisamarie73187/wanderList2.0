import type { ComponentType } from 'react';
import type { ExploreResult } from '../../../../types/exploreResult.ts';
import {
  Body,
  ErrorMessage,
  SecondaryButton,
  Skeleton,
} from '../../../ui/index.ts';
import type { ExploreStatus } from '../../useExplorePlaces.ts';
import {
  EMPTY_MESSAGE,
  ERROR_MESSAGE,
  LOADING_HINT,
  SKELETON_ROWS,
} from './constants.ts';
import { ExploreResultRow } from './ExploreResultRow/index.tsx';
import './ExploreResults.css';

interface ExploreViewProps {
  places: ExploreResult[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onRetry: () => void;
}

interface ExploreResultsProps extends ExploreViewProps {
  status: ExploreStatus;
}

const LoadingView = () => (
  <>
    <Body text={LOADING_HINT} size="sm" isMuted />
    <Skeleton size="card" rows={SKELETON_ROWS} />
  </>
);

const ErrorView = ({ onRetry }: ExploreViewProps) => (
  <>
    <ErrorMessage type="error" message={ERROR_MESSAGE} />
    <SecondaryButton text="Try again" size="sm" onClick={onRetry} />
  </>
);

const EmptyView = () => <Body text={EMPTY_MESSAGE} size="sm" isMuted />;

const ReadyView = ({ places, selectedId, onSelect }: ExploreViewProps) => (
  <ul className="explore-results">
    {places.map((place) => (
      <ExploreResultRow
        key={place.googlePlaceId}
        place={place}
        isSelected={place.googlePlaceId === selectedId}
        onSelect={() => onSelect(place.googlePlaceId)}
      />
    ))}
  </ul>
);

const NoView = () => null;

const EXPLORE_VIEWS: Record<ExploreStatus, ComponentType<ExploreViewProps>> = {
  idle: NoView,
  loading: LoadingView,
  error: ErrorView,
  empty: EmptyView,
  ready: ReadyView,
};

export const ExploreResults = ({
  places,
  selectedId,
  onSelect,
  status,
  onRetry,
}: ExploreResultsProps) => {
  const ExploreView = EXPLORE_VIEWS[status];

  return (
    <ExploreView
      places={places}
      selectedId={selectedId}
      onSelect={onSelect}
      onRetry={onRetry}
    />
  );
};
