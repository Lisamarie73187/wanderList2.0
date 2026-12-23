import type { MapArea } from '../types/mapArea.ts';

interface Bounds {
  getNorth: () => number;
  getSouth: () => number;
  getEast: () => number;
  getWest: () => number;
}

export const getBoundsArea = (bounds: Bounds): MapArea => ({
  north: bounds.getNorth(),
  south: bounds.getSouth(),
  east: bounds.getEast(),
  west: bounds.getWest(),
});
