import type { DriveLeg } from '../types/driveLeg.ts';
import type { DayGroup } from './groupPlacesByDay.ts';

export const splitLegsByDay = (
  days: DayGroup[],
  legs: (DriveLeg | null)[],
): Record<number, (DriveLeg | null)[]> => {
  const legsByDay: Record<number, (DriveLeg | null)[]> = {};
  let startIndex = 0;

  for (const { day, places } of days) {
    legsByDay[day] = legs.slice(startIndex, startIndex + places.length);
    startIndex += places.length;
  }

  return legsByDay;
};
