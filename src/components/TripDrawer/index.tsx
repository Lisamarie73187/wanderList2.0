'use client';

import { useTrip } from '../../hooks/useTrip.ts';
import { ErrorMessage, Skeleton } from '../ui/index.ts';
import { PlaceDetailsSheet } from './PlaceDetailsSheet/index.tsx';
import { PlacesList } from './PlacesList/index.tsx';
import { TripHeader } from './TripHeader/index.tsx';

interface TripDrawerProps {
  tripId: string;
}

export const TripDrawer = ({ tripId }: TripDrawerProps) => {
  const { trip, isLoading, error } = useTrip(tripId);

  if (isLoading) {
    return <Skeleton size="card" />;
  }
  if (error || !trip) {
    return (
      <ErrorMessage type="error" message="This trip couldn’t be loaded." />
    );
  }

  return (
    <>
      <TripHeader
        name={trip.name}
        startDate={trip.startDate}
        endDate={trip.endDate}
      />
      <PlacesList startDate={trip.startDate} />
      <PlaceDetailsSheet startDate={trip.startDate} />
    </>
  );
};
