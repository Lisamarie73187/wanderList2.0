import type { Coordinate } from '../types/coordinate.ts';
import type { DriveLeg } from '../types/driveLeg.ts';
import { readCachedDriveLegs, writeCachedDriveLegs } from './driveLegCache.ts';

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
const DIRECTIONS_URL = 'https://api.mapbox.com/directions/v5/mapbox/driving';

interface DirectionsResponse {
  routes?: { legs: { distance: number; duration: number }[] }[];
}

export const getRouteSegmentLegs = async (
  coordinates: Coordinate[],
): Promise<DriveLeg[]> => {
  if (!MAPBOX_TOKEN) {
    throw new Error('Missing Mapbox token.');
  }

  const path = coordinates.map(({ lng, lat }) => `${lng},${lat}`).join(';');
  const cached = readCachedDriveLegs(path);

  if (cached) {
    return cached;
  }

  const response = await fetch(
    `${DIRECTIONS_URL}/${path}?overview=false&access_token=${MAPBOX_TOKEN}`,
  );

  if (!response.ok) {
    throw new Error(`Directions request failed with ${response.status}.`);
  }

  const body: DirectionsResponse = await response.json();
  const route = body.routes?.[0];

  if (!route) {
    throw new Error('No driving route found.');
  }

  const legs = route.legs.map(({ distance, duration }) => ({
    distanceMeters: distance,
    durationSeconds: duration,
  }));

  writeCachedDriveLegs(path, legs);

  return legs;
};
