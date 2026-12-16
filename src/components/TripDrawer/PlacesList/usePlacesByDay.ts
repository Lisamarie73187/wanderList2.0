import { usePlaces } from '../../../hooks/usePlaces.ts';
import { groupPlacesByDay } from '../../../utils/groupPlacesByDay.ts';

export type PlacesStatus = 'loading' | 'error' | 'empty' | 'ready';

const STATUS_PRIORITY: PlacesStatus[] = ['loading', 'error', 'empty', 'ready'];

export const usePlacesByDay = (tripId: string) => {
  const { places, isLoading, error } = usePlaces(tripId);
  const days = groupPlacesByDay(places);

  const isStatus: Record<PlacesStatus, boolean> = {
    loading: isLoading,
    error: Boolean(error),
    empty: days.length === 0,
    ready: true,
  };
  const status = STATUS_PRIORITY.find((candidate) => isStatus[candidate]);

  return { days, status: status ?? 'ready' };
};
