'use client';

import type { ComponentType } from 'react';
import type { DayGroup } from '../../../utils/groupPlacesByDay.ts';
import { Body, ErrorMessage } from '../../ui/index.ts';
import { PlacesDays } from './PlacesDays/index.tsx';
import { PlacesListSkeleton } from './PlacesListSkeleton/index.tsx';
import { useTripPlaces } from '../../../hooks/useTripPlaces.ts';
import type { PlacesStatus } from '../../../types/tripPlaces.ts';

interface PlacesViewProps {
  days: DayGroup[];
  startDate: string;
}

interface PlacesListProps {
  startDate: string;
}

const RENUMBER_ERROR_MESSAGE =
  'The place was deleted, but the days couldn’t be renumbered.';

const PLACES_VIEWS: Record<PlacesStatus, ComponentType<PlacesViewProps>> = {
  loading: () => <PlacesListSkeleton />,
  error: () => (
    <ErrorMessage type="error" message="The places couldn’t be loaded." />
  ),
  empty: () => <Body text="No places yet." />,
  ready: PlacesDays,
};

export const PlacesList = ({ startDate }: PlacesListProps) => {
  const { days, status, moveError, editFailure } = useTripPlaces();
  const PlacesView = PLACES_VIEWS[status];

  return (
    <>
      {Boolean(moveError) && (
        <ErrorMessage type="error" message="The move couldn’t be saved." />
      )}
      {editFailure === 'renumber' && (
        <ErrorMessage type="error" message={RENUMBER_ERROR_MESSAGE} />
      )}
      <PlacesView days={days} startDate={startDate} />
    </>
  );
};
