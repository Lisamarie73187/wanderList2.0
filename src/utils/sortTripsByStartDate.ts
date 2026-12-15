import type { Trip } from '../types/trip.ts';

export const sortTripsByStartDate = (trips: Trip[]): Trip[] =>
  trips.toSorted(
    (first, second) =>
      Number(!first.startDate) - Number(!second.startDate) ||
      first.startDate.localeCompare(second.startDate),
  );
