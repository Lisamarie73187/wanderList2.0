import type { Coordinate } from '../types/coordinate.ts';
import type { LngLat } from '../types/dayRoute.ts';

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
const DIRECTIONS_URL = 'https://api.mapbox.com/directions/v5/mapbox/driving';
const ROUTE_PARAMS = 'overview=full&geometries=geojson';

interface RouteResponse {
  routes?: { geometry: { coordinates: LngLat[] } }[];
}

const routeRequests = new Map<string, Promise<LngLat[]>>();

const requestRoute = async (path: string): Promise<LngLat[]> => {
  if (!MAPBOX_TOKEN) {
    throw new Error('Missing Mapbox token.');
  }

  const response = await fetch(
    `${DIRECTIONS_URL}/${path}?${ROUTE_PARAMS}&access_token=${MAPBOX_TOKEN}`,
  );

  if (!response.ok) {
    throw new Error(`Directions request failed with ${response.status}.`);
  }

  const body: RouteResponse = await response.json();
  const route = body.routes?.[0];

  if (!route) {
    throw new Error('No driving route found.');
  }

  return route.geometry.coordinates;
};

export const getRouteGeometry = (
  coordinates: Coordinate[],
): Promise<LngLat[]> => {
  const path = coordinates.map(({ lng, lat }) => `${lng},${lat}`).join(';');
  const cached = routeRequests.get(path);

  if (cached) {
    return cached;
  }

  const request = requestRoute(path).catch((error: unknown) => {
    routeRequests.delete(path);
    throw error;
  });

  routeRequests.set(path, request);

  return request;
};
