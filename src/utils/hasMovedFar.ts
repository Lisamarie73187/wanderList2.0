import type { MapArea } from '../types/mapArea.ts';
import { getViewOverlap } from './getViewOverlap.ts';

export const MIN_SEARCHED_SHARE = 0.6;

export const hasMovedFar = (searched: MapArea, view: MapArea): boolean =>
  getViewOverlap(searched, view) < MIN_SEARCHED_SHARE;
