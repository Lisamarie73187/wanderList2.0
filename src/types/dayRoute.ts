export type LngLat = [number, number];

export interface DayRoute {
  day: number;
  colorIndex: number;
  coordinates: LngLat[];
}

export interface RouteFeature {
  type: 'Feature';
  properties: { day: number; color: string };
  geometry: { type: 'LineString'; coordinates: LngLat[] };
}

export interface RouteFeatureCollection {
  type: 'FeatureCollection';
  features: RouteFeature[];
}
