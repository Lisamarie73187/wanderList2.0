import Link from 'next/link';
import { useState } from 'react';
import type { Trip } from '../../types/trip.ts';
import { formatTripDates } from '../../utils/formatTripDates.ts';
import { splitTripsByDate } from '../../utils/splitTripsByDate.ts';
import { SectionHeading } from '../ui/index.ts';
import './TripList.css';

export interface TripListProps {
  trips: Trip[];
}

const TripItems = ({ trips }: TripListProps) => (
  <ul className="trip-list__items">
    {trips.map((trip) => (
      <li className="trip-list__item" key={trip.id}>
        <h3 className="trip-list__name">{trip.name}</h3>
        <p className="trip-list__detail">{trip.destination}</p>
        <p className="trip-list__detail">
          {formatTripDates(trip.startDate, trip.endDate)}
        </p>
      </li>
    ))}
  </ul>
);

const getToday = () => new Date().toLocaleDateString('en-CA');

export const TripList = ({ trips }: TripListProps) => {
  const [today] = useState(getToday);
  const { upcomingTrips, pastTrips } = splitTripsByDate(trips, today);

  return (
    <>
      <section className="trip-list" aria-labelledby="upcoming-trips-title">
        <div className="trip-list__header">
          <SectionHeading text="Upcoming trips" id="upcoming-trips-title" />
          <Link className="trip-list__new" href="/trips/new">
            New trip
          </Link>
        </div>
        {upcomingTrips.length ? (
          <TripItems trips={upcomingTrips} />
        ) : (
          <p>No upcoming trips.</p>
        )}
      </section>
      {pastTrips.length > 0 && (
        <section className="trip-list" aria-labelledby="past-trips-title">
          <SectionHeading text="Past trips" id="past-trips-title" />
          <TripItems trips={pastTrips} />
        </section>
      )}
    </>
  );
};
