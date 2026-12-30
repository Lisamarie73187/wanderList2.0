import type { MapArea } from '../types/mapArea.ts';

const getSpan = (low: number, high: number): number => Math.max(0, high - low);

export const getViewOverlap = (searched: MapArea, view: MapArea): number => {
  const viewSize =
    getSpan(view.south, view.north) * getSpan(view.west, view.east);

  if (viewSize === 0) {
    return 1;
  }

  const sharedHeight = getSpan(
    Math.max(searched.south, view.south),
    Math.min(searched.north, view.north),
  );
  const sharedWidth = getSpan(
    Math.max(searched.west, view.west),
    Math.min(searched.east, view.east),
  );

  return (sharedHeight * sharedWidth) / viewSize;
};
