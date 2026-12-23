import type { MapArea } from '../types/mapArea.ts';
import { getAreaSizeMiles } from './mapArea.ts';
import { MAX_AREA_MILES } from './parseMapArea.ts';

export const isAreaTooLarge = (area: MapArea): boolean => {
  const { widthMiles, heightMiles } = getAreaSizeMiles(area);

  return Math.max(widthMiles, heightMiles) > MAX_AREA_MILES;
};
