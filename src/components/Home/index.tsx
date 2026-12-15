'use client';

import { useTrips } from './useTrips.ts';
import { TripForm } from '../TripForm/index.tsx';
import { TripList } from '../TripList/index.tsx';
import { TripListSkeleton } from './TripListSkeleton/index.tsx';
import { ErrorMessage, SectionHeading } from '../ui/index.ts';

export const Home = () => {
  const { trips, isLoading, error, addTrip } = useTrips();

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
        <TripForm onSaved={addTrip} />
      </>
    );
  }

  return <TripList trips={trips} />;
};
