import type { Coordinate } from '../types/coordinate.ts';
import type { DayGroup } from './groupPlacesByDay.ts';

const MIN_LINE_POINTS = 2;

export interface RouteLine {
  day: number;
  colorIndex: number;
  coordinates: Coordinate[];
}

export const getRouteLines = (days: DayGroup[]): RouteLine[] =>
  days
    .map(({ day, colorIndex, places }) => ({
      day,
      colorIndex,
      coordinates: places
        .filter(
          (place) => Number.isFinite(place.lat) && Number.isFinite(place.lng),
        )
        .map(({ lat, lng }) => ({ lat, lng })),
    }))
    .filter(({ coordinates }) => coordinates.length >= MIN_LINE_POINTS);
