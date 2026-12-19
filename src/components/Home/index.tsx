'use client';

import { useOpenTrip } from '../../hooks/useOpenTrip.ts';
import { useTrips } from './useTrips.ts';
import { TripForm } from '../TripForm/index.tsx';
import { TripList } from '../TripList/index.tsx';
import { TripListSkeleton } from './TripListSkeleton/index.tsx';
import { ErrorMessage, SectionHeading } from '../ui/index.ts';

export const Home = () => {
  const { trips, isLoading, error } = useTrips();
  const { openTrip } = useOpenTrip();

  if (isLoading) {
    return <TripListSkeleton />;
  }
  if (error) {
    return (
      <ErrorMessage type="error" message="Your trips couldn’t be loaded." />
    );
  }
  if (!trips.length) {
    return (
      <>
        <SectionHeading text="Create your first trip" />
        <TripForm onSaved={openTrip} />
      </>
    );
  }

  return <TripList trips={trips} />;
};
