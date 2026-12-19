import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteTrip } from '../services/trips.ts';
import { queryKeys } from './queryKeys.ts';

export const useDeleteTrip = (tripId: string, onDeleted: () => void) => {
  const queryClient = useQueryClient();
  const deleteMutation = useMutation({
    mutationFn: () => deleteTrip(tripId),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: queryKeys.trip(tripId) });
      queryClient.removeQueries({ queryKey: queryKeys.places(tripId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.trips() });
      onDeleted();
    },
  });

  return {
    removeTrip: deleteMutation.mutate,
    isDeleting: deleteMutation.isPending,
    deleteError: deleteMutation.error,
    resetDelete: deleteMutation.reset,
  };
};
