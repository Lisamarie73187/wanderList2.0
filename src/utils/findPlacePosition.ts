import type { NumberedPlace } from '../types/place.ts';
import type { DayGroup } from './groupPlacesByDay.ts';

export interface PlacePosition {
  place: NumberedPlace;
  day: number;
  colorIndex: number;
  index: number;
  dayPlaceCount: number;
}

export const findPlacePosition = (
  days: DayGroup[],
  placeId: string,
): PlacePosition | null => {
  for (const { day, colorIndex, places } of days) {
    const index = places.findIndex((place) => place.id === placeId);

    if (index !== -1) {
      return {
        place: places[index],
        day,
        colorIndex,
        index,
        dayPlaceCount: places.length,
      };
    }
  }

  return null;
};
