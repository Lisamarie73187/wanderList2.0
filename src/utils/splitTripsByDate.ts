import type { Trip } from '../types/trip.ts';

export const splitTripsByDate = (trips: Trip[], today: string) => {
  const isPast = ({ startDate, endDate }: Trip) => {
    const lastDay = endDate || startDate;

    return lastDay !== '' && lastDay < today;
  };

  return {
    upcomingTrips: trips.filter((trip) => !isPast(trip)),
    pastTrips: trips.filter(isPast),
  };
};
