import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getPlaces } from '../services/places.ts';
import type { Place } from '../types/place.ts';
import { queryKeys } from './queryKeys.ts';

const NO_PLACES: Place[] = [];

export const usePlaces = (tripId: string) => {
  const queryClient = useQueryClient();
  const queryKey = queryKeys.places(tripId);
  const { data, isPending, error } = useQuery({
    queryKey,
    queryFn: () => getPlaces(tripId),
  });

  const setPlaces = (places: Place[]) =>
    queryClient.setQueryData<Place[]>(queryKey, places);

  const addLoadedPlace = (place: Place) =>
    queryClient.setQueryData<Place[]>(queryKey, (current = NO_PLACES) => [
      ...current,
      place,
    ]);

  return {
    places: data ?? NO_PLACES,
    isLoading: isPending,
    error,
    addLoadedPlace,
    setPlaces,
  };
};
