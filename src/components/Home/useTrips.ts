import { useQuery, useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '../../hooks/queryKeys.ts';
import { getTrips } from '../../services/trips.ts';
import type { Trip } from '../../types/trip.ts';
import { sortTripsByStartDate } from '../../utils/sortTripsByStartDate.ts';

const NO_TRIPS: Trip[] = [];

export const useTrips = () => {
  const queryClient = useQueryClient();
  const { data, isPending, error } = useQuery({
    queryKey: queryKeys.trips(),
    queryFn: getTrips,
    select: sortTripsByStartDate,
  });

  const addTrip = (trip: Trip) =>
    queryClient.setQueryData<Trip[]>(
      queryKeys.trips(),
      (current = NO_TRIPS) => [...current, trip],
    );

  return { trips: data ?? NO_TRIPS, isLoading: isPending, error, addTrip };
};
