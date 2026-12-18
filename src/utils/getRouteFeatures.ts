import type { DayRoute, RouteFeatureCollection } from '../types/dayRoute.ts';

export const getRouteFeatures = (
  routes: DayRoute[],
  getColor: (colorIndex: number) => string,
): RouteFeatureCollection => ({
  type: 'FeatureCollection',
  features: routes.map(({ day, colorIndex, coordinates }) => ({
    type: 'Feature',
    properties: { day, color: getColor(colorIndex) },
    geometry: { type: 'LineString', coordinates },
  })),
});
