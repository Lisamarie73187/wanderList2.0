import type { MapArea } from '../types/mapArea.ts';

export const isSameArea = (first: MapArea, second: MapArea): boolean =>
  first.north === second.north &&
  first.south === second.south &&
  first.east === second.east &&
  first.west === second.west;
