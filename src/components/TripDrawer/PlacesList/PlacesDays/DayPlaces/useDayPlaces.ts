import { useDroppable } from '@dnd-kit/core';
import { useTripPlaces } from '../../../../../hooks/useTripPlaces.ts';
import type { DriveLeg } from '../../../../../types/driveLeg.ts';
import type { DayGroup } from '../../../../../utils/groupPlacesByDay.ts';
import { getDayDropId } from '../DayDragArea/constants.ts';

const NO_LEG: DriveLeg | null = null;

export const useDayPlaces = (day: DayGroup, legs: (DriveLeg | null)[]) => {
  const { selectedPlaceId, selectPlace, openDetails, isDragging, isSaving } =
    useTripPlaces();
  const { setNodeRef } = useDroppable({ id: getDayDropId(day.day) });

  const stops = day.places.map((place, index) => ({
    place,
    legToNext: isDragging ? NO_LEG : (legs[index] ?? NO_LEG),
  }));

  return {
    setNodeRef,
    stops,
    placeIds: day.places.map(({ id }) => id),
    selectedPlaceId,
    selectPlace,
    openDetails,
    isSaving,
  };
};
