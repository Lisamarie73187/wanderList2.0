import type { DayPlanStop } from '../types/dayPlan.ts';
import type { MapArea } from '../types/mapArea.ts';

export const STOPS_AREA_PADDING_DEGREES = 0.05;

export const getStopsArea = (stops: DayPlanStop[]): MapArea => {
  const lats = stops.map(({ lat }) => lat);
  const lngs = stops.map(({ lng }) => lng);

  return {
    north: Math.max(...lats) + STOPS_AREA_PADDING_DEGREES,
    south: Math.min(...lats) - STOPS_AREA_PADDING_DEGREES,
    east: Math.max(...lngs) + STOPS_AREA_PADDING_DEGREES,
    west: Math.min(...lngs) - STOPS_AREA_PADDING_DEGREES,
  };
};
