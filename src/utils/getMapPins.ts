import type { MapPin } from '../types/mapPin.ts';
import type { DayGroup } from './groupPlacesByDay.ts';

export const getMapPins = (days: DayGroup[]): MapPin[] =>
  days.flatMap(({ day, colorIndex, places }) =>
    places
      .filter(
        (place) => Number.isFinite(place.lat) && Number.isFinite(place.lng),
      )
      .map((place) => ({
        id: place.id,
        day,
        number: place.number,
        colorIndex,
        name: place.name,
        lng: place.lng,
        lat: place.lat,
      })),
  );
