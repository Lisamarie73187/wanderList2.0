import { useEffect, useState } from 'react';
import { getPlaces } from '../services/places.ts';
import type { Place } from '../types/place.ts';

export const usePlaces = (tripId: string) => {
  const [places, setPlaces] = useState<Place[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    let isCurrent = true;

    getPlaces(tripId)
      .then((loadedPlaces) => isCurrent && setPlaces(loadedPlaces))
      .catch((caught) => isCurrent && setError(caught))
      .finally(() => isCurrent && setIsLoading(false));

    return () => {
      isCurrent = false;
    };
  }, [tripId]);

  const addLoadedPlace = (place: Place) =>
    setPlaces((current) => [...current, place]);

  return { places, isLoading, error, addLoadedPlace, setPlaces };
};
