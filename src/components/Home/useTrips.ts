import { useEffect, useState } from 'react';
import { getTrips } from '../../services/trips.ts';
import type { Trip } from '../../types/trip.ts';
import { sortTripsByStartDate } from '../../utils/sortTripsByStartDate.ts';

export const useTrips = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    getTrips()
      .then((storedTrips) => setTrips(sortTripsByStartDate(storedTrips)))
      .catch(setError)
      .finally(() => setIsLoading(false));
  }, []);

  const addTrip = (trip: Trip) => {
    setTrips((current) => sortTripsByStartDate([...current, trip]));
  };

  return { trips, isLoading, error, addTrip };
};
