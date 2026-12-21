import type { Coordinate } from '../types/coordinate.ts';
import type { MapArea } from '../types/mapArea.ts';

const MILES_PER_DEGREE = 69;
const MIN_MILES = 1;

export const getAreaCenter = ({
  north,
  south,
  east,
  west,
}: MapArea): Coordinate => ({
  lat: (north + south) / 2,
  lng: (east + west) / 2,
});

export const getAreaSizeMiles = (
  area: MapArea,
): { widthMiles: number; heightMiles: number } => {
  const { lat } = getAreaCenter(area);
  const widthMiles =
    (area.east - area.west) *
    MILES_PER_DEGREE *
    Math.cos((lat * Math.PI) / 180);
  const heightMiles = (area.north - area.south) * MILES_PER_DEGREE;

  return {
    widthMiles: Math.max(MIN_MILES, Math.round(widthMiles)),
    heightMiles: Math.max(MIN_MILES, Math.round(heightMiles)),
  };
};
