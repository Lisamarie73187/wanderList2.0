'use client';

import type { ComponentType } from 'react';
import type { DayGroup } from '../../../utils/groupPlacesByDay.ts';
import { Body, ErrorMessage } from '../../ui/index.ts';
import { PlacesDays } from './PlacesDays/index.tsx';
import { PlacesListSkeleton } from './PlacesListSkeleton/index.tsx';
import { usePlacesByDay, type PlacesStatus } from './usePlacesByDay.ts';

interface PlacesListProps {
  tripId: string;
}

interface PlacesViewProps {
  days: DayGroup[];
}

const PLACES_VIEWS: Record<PlacesStatus, ComponentType<PlacesViewProps>> = {
  loading: () => <PlacesListSkeleton />,
  error: () => (
    <ErrorMessage type="error" message="The places couldn’t be loaded." />
  ),
  empty: () => <Body text="No places yet." />,
  ready: PlacesDays,
};

export const PlacesList = ({ tripId }: PlacesListProps) => {
  const { days, status } = usePlacesByDay(tripId);
  const PlacesView = PLACES_VIEWS[status];

  return <PlacesView days={days} />;
};
