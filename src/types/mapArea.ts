import type { Coordinate } from './coordinate.ts';

export interface MapArea {
  north: number;
  south: number;
  east: number;
  west: number;
}

export interface AreaDescription {
  name: string | null;
  center: Coordinate;
  widthMiles: number;
  heightMiles: number;
}
