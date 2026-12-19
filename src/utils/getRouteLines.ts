import type { Coordinate } from '../types/coordinate.ts';
import type { DayGroup } from './groupPlacesByDay.ts';

const MIN_LINE_POINTS = 2;

export interface RouteLine {
  day: number;
  colorIndex: number;
  coordinates: Coordinate[];
}

const hasUsableCoordinates = ({ lat, lng }: Coordinate) =>
  Number.isFinite(lat) && Number.isFinite(lng);

export const getRouteLines = (days: DayGroup[]): RouteLine[] => {
  let previousEnd: Coordinate | null = null;

  return days
    .map(({ day, colorIndex, places }): RouteLine => {
      const stops = places
        .filter(hasUsableCoordinates)
        .map(({ lat, lng }) => ({ lat, lng }));
      const coordinates = previousEnd ? [previousEnd, ...stops] : stops;

      previousEnd = stops.at(-1) ?? previousEnd;

      return { day, colorIndex, coordinates };
    })
    .filter(({ coordinates }) => coordinates.length >= MIN_LINE_POINTS);
};
