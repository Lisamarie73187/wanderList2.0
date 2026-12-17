import type { Coordinate } from '../types/coordinate.ts';

const MAX_WAYPOINTS = 25;
const MIN_WAYPOINTS = 2;

export interface RouteSegment {
  startIndex: number;
  coordinates: Coordinate[];
}

const isValidCoordinate = ({ lat, lng }: Coordinate): boolean =>
  Number.isFinite(lat) && Number.isFinite(lng);

export const getRouteSegments = (coordinates: Coordinate[]): RouteSegment[] => {
  const segments: RouteSegment[] = [];
  let current: RouteSegment | null = null;

  for (const [index, coordinate] of coordinates.entries()) {
    if (!isValidCoordinate(coordinate)) {
      current = null;
      continue;
    }
    if (current && current.coordinates.length < MAX_WAYPOINTS) {
      current.coordinates.push(coordinate);
      continue;
    }

    current = {
      startIndex: current ? index - 1 : index,
      coordinates: current
        ? [coordinates[index - 1], coordinate]
        : [coordinate],
    };
    segments.push(current);
  }

  return segments.filter(
    ({ coordinates: points }) => points.length >= MIN_WAYPOINTS,
  );
};
