import { useState } from 'react';
import type { Trip } from '../../types/trip.ts';
import { splitTripsByDate } from '../../utils/splitTripsByDate.ts';
import {
  Body,
  Link,
  Section,
  SectionHeading,
  SpaceBetweenContainer,
} from '../ui/index.ts';
import { TripItems } from './TripItems/index.tsx';

export interface TripListProps {
  trips: Trip[];
}

const getToday = () => new Date().toLocaleDateString('en-CA');

export const TripList = ({ trips }: TripListProps) => {
  const [today] = useState(getToday);
  const { upcomingTrips, pastTrips } = splitTripsByDate(trips, today);

  return (
    <>
      <Section labelledBy="upcoming-trips-title">
        <SpaceBetweenContainer>
          <SectionHeading text="Upcoming trips" id="upcoming-trips-title" />
          <Link text="New trip" href="/trips/new" isButton />
        </SpaceBetweenContainer>
        {upcomingTrips.length ? (
          <TripItems trips={upcomingTrips} />
        ) : (
          <Body text="No upcoming trips." />
        )}
      </Section>
      {pastTrips.length > 0 && (
        <Section labelledBy="past-trips-title">
          <SectionHeading text="Past trips" id="past-trips-title" />
          <TripItems trips={pastTrips} />
        </Section>
      )}
    </>
  );
};
