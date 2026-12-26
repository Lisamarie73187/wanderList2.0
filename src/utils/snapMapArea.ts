import type { MapArea } from '../types/mapArea.ts';

const STEP_LADDER = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5];
const STEPS_PER_VIEW = 4;
const FLOAT_PRECISION = 6;
const MAX_LATITUDE = 90;
const MAX_LONGITUDE = 180;

const pickStep = (span: number): number => {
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
  const latitudeStep = pickStep(area.north - area.south);
  const longitudeStep = pickStep(area.east - area.west);

  return {
    north: snap(area.north, latitudeStep, Math.ceil, MAX_LATITUDE),
    south: snap(area.south, latitudeStep, Math.floor, MAX_LATITUDE),
    east: snap(area.east, longitudeStep, Math.ceil, MAX_LONGITUDE),
    west: snap(area.west, longitudeStep, Math.floor, MAX_LONGITUDE),
  };
};
