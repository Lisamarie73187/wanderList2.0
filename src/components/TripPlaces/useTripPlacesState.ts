import { useCallback, useMemo, useState } from 'react';
import { usePlaceReorder } from '../../hooks/usePlaceReorder.ts';
import { usePlaces } from '../../hooks/usePlaces.ts';
import { createPlace } from '../../services/places.ts';
import type { PlaceDetails } from '../../types/placeDetails.ts';
import { getNextOrderIndex } from '../../utils/getNextOrderIndex.ts';
import { getMapPins } from '../../utils/getMapPins.ts';
import { groupPlacesByDay } from '../../utils/groupPlacesByDay.ts';
import type { PlacesStatus, TripPlacesValue } from '../../types/tripPlaces.ts';

const STATUS_PRIORITY: PlacesStatus[] = ['loading', 'error', 'empty', 'ready'];

export const useTripPlacesState = (tripId: string): TripPlacesValue => {
  const { places, isLoading, error, addLoadedPlace, setPlaces } =
    usePlaces(tripId);
  const { draftPlaces, ...reorder } = usePlaceReorder(places, setPlaces);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);

  const settledDays = useMemo(() => groupPlacesByDay(places), [places]);
  const days = useMemo(
    () => (draftPlaces ? groupPlacesByDay(draftPlaces) : settledDays),
    [draftPlaces, settledDays],
  );
  const pins = useMemo(() => getMapPins(days), [days]);
  const selectPlace = useCallback(
    (id: string) => {
      const hasPin = pins.some((pin) => pin.id === id);

      if (!hasPin) {
        return;
      }

      setSelectedPlaceId((current) => (current === id ? null : id));
    },
    [pins],
  );

  const addPlace = async (details: PlaceDetails, day: number) => {
    const savedPlace = await createPlace({
      tripId,
      details,
      day,
      orderIndex: getNextOrderIndex(places, day),
    });

    addLoadedPlace(savedPlace);
    setSelectedPlaceId(savedPlace.id);
  };

  const isStatus: Record<PlacesStatus, boolean> = {
    loading: isLoading,
    error: Boolean(error),
    empty: days.length === 0,
    ready: true,
  };
  const status = STATUS_PRIORITY.find((candidate) => isStatus[candidate]);

  return {
    days,
    settledDays,
    pins,
    status: status ?? 'ready',
    selectedPlaceId,
    selectPlace,
    addPlace,
    isDragging: draftPlaces !== null,
    isSaving: reorder.isSaving,
    moveError: reorder.moveError,
    previewMove: reorder.previewMove,
    commitMove: reorder.commitMove,
    cancelMove: reorder.cancelMove,
  };
};
