import { useQuery } from '@tanstack/react-query';
import { getTrip } from '../services/trip.ts';
import { queryKeys } from './queryKeys.ts';

export const useTrip = (tripId: string) => {
  const { data, isPending, error } = useQuery({
    queryKey: queryKeys.trip(tripId),
    queryFn: () => getTrip(tripId),
  });

  return { trip: data ?? null, isLoading: isPending, error };
};
