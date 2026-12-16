import { useEffect, useState } from 'react';
import { getTrip } from '../services/trip.ts';
import type { Trip } from '../types/trip.ts';

export const useTrip = (tripId: string) => {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    let isCurrent = true;

    getTrip(tripId)
      .then((loadedTrip) => isCurrent && setTrip(loadedTrip))
      .catch((caught) => isCurrent && setError(caught))
      .finally(() => isCurrent && setIsLoading(false));

    return () => {
      isCurrent = false;
    };
  }, [tripId]);

  return { trip, isLoading, error };
};
