import { useCallback, useMemo, useState } from 'react';
import { useApplyDayPlan } from '../../hooks/useApplyDayPlan.ts';
import { usePlaceEdits } from '../../hooks/usePlaceEdits.ts';
import { usePlaceReorder } from '../../hooks/usePlaceReorder.ts';
import { usePlaces } from '../../hooks/usePlaces.ts';
import { createPlace } from '../../services/places.ts';
import type { PlaceDetails } from '../../types/placeDetails.ts';
import { getNextOrderIndex } from '../../utils/getNextOrderIndex.ts';
import { findPlacePosition } from '../../utils/findPlacePosition.ts';
import { getMapPins } from '../../utils/getMapPins.ts';
import { groupPlacesByDay } from '../../utils/groupPlacesByDay.ts';
import type { PlacesStatus, TripPlacesValue } from '../../types/tripPlaces.ts';

const STATUS_PRIORITY: PlacesStatus[] = ['loading', 'error', 'empty', 'ready'];

export const useTripPlacesState = (tripId: string): TripPlacesValue => {
  const { places, isLoading, error, addLoadedPlace, setPlaces } =
    usePlaces(tripId);
  const { draftPlaces, ...reorder } = usePlaceReorder(places, setPlaces);
  const edits = usePlaceEdits(places, setPlaces);
  const dayPlan = useApplyDayPlan(tripId, places, setPlaces);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [detailsPlaceId, setDetailsPlaceId] = useState<string | null>(null);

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

  const detailsPlace = detailsPlaceId
    ? (findPlacePosition(days, detailsPlaceId)?.place ?? null)
    : null;

  const openDetails = (id: string) => {
    setDetailsPlaceId(id);
    setSelectedPlaceId(id);
  };

  const closeDetails = useCallback(() => setDetailsPlaceId(null), []);

  const deletePlace = async (id: string) => {
    const wasDeleted = await edits.removePlace(id);

    if (wasDeleted) {
      setDetailsPlaceId(null);
      setSelectedPlaceId((current) => (current === id ? null : current));
    }

    return wasDeleted;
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
    isSaving: reorder.isSaving || dayPlan.isApplyingPlan,
    moveError: reorder.moveError,
    previewMove: reorder.previewMove,
    commitMove: reorder.commitMove,
    cancelMove: reorder.cancelMove,
    reorderDay: reorder.reorderDay,
    applyDayPlan: dayPlan.applyDayPlan,
    detailsPlace,
    isEditing: edits.isWorking,
    editError: edits.editError,
    editFailure: edits.editFailure,
    clearEditFailure: edits.clearEditFailure,
    openDetails,
    closeDetails,
    savePlaceFields: edits.savePlaceFields,
    deletePlace,
  };
};
