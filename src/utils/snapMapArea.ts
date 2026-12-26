import type { MapArea } from '../types/mapArea.ts';

const STEP_LADDER = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5];
const STEPS_PER_VIEW = 4;
const FLOAT_PRECISION = 6;
const MAX_LATITUDE = 90;
const MAX_LONGITUDE = 180;

const pickStep = ({ north, south, east, west }: MapArea): number => {
  const span = Math.max(north - south, east - west);
  const fitting = STEP_LADDER.filter((step) => step * STEPS_PER_VIEW <= span);

  return fitting.at(-1) ?? STEP_LADDER[0];
};

const snap = (
  value: number,
  step: number,
  round: (steps: number) => number,
  limit: number,
): number => {
  const steps = Number((value / step).toFixed(FLOAT_PRECISION));
  const snapped = Number((round(steps) * step).toFixed(FLOAT_PRECISION));

  return Math.max(-limit, Math.min(limit, snapped));
};

export const snapMapArea = (area: MapArea): MapArea => {
  const step = pickStep(area);

  return {
    north: snap(area.north, step, Math.ceil, MAX_LATITUDE),
    south: snap(area.south, step, Math.floor, MAX_LATITUDE),
    east: snap(area.east, step, Math.ceil, MAX_LONGITUDE),
    west: snap(area.west, step, Math.floor, MAX_LONGITUDE),
  };
};
