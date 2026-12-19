import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../../hooks/queryKeys.ts';
import { getTrips } from '../../services/trips.ts';
import type { Trip } from '../../types/trip.ts';
import { sortTripsByStartDate } from '../../utils/sortTripsByStartDate.ts';

const NO_TRIPS: Trip[] = [];

export const useTrips = () => {
  const { data, isPending, error } = useQuery({
    queryKey: queryKeys.trips(),
    queryFn: getTrips,
    select: sortTripsByStartDate,
  });

  return { trips: data ?? NO_TRIPS, isLoading: isPending, error };
};
