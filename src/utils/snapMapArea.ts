import type { MapArea } from '../types/mapArea.ts';

const STEPS_PER_DEGREE = 100;
const FLOAT_PRECISION = 6;
const MAX_LATITUDE = 90;
const MAX_LONGITUDE = 180;

const snap = (
  value: number,
  round: (steps: number) => number,
  limit: number,
): number => {
  const steps = Number((value * STEPS_PER_DEGREE).toFixed(FLOAT_PRECISION));
  const snapped = round(steps) / STEPS_PER_DEGREE;

  return Math.max(-limit, Math.min(limit, snapped));
};

export const snapMapArea = ({
  north,
  south,
  east,
  west,
}: MapArea): MapArea => ({
  north: snap(north, Math.ceil, MAX_LATITUDE),
  south: snap(south, Math.floor, MAX_LATITUDE),
  east: snap(east, Math.ceil, MAX_LONGITUDE),
  west: snap(west, Math.floor, MAX_LONGITUDE),
});
