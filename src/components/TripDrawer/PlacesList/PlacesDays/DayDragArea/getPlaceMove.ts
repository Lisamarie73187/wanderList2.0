import type { PlaceMove } from '../../../../../types/placeMove.ts';
import type { DayGroup } from '../../../../../utils/groupPlacesByDay.ts';
import { findPlacePosition } from '../../../../../utils/findPlacePosition.ts';
import { getDayDropId, NEW_DAY_DROP_ID } from './constants.ts';

export const getNextDay = (days: DayGroup[]): number =>
  Math.max(0, ...days.map(({ day }) => day)) + 1;

export const getPlaceMove = (
  days: DayGroup[],
  placeId: string,
  overId: string,
): PlaceMove | null => {
  const overPlace = findPlacePosition(days, overId);

  if (overPlace) {
    return { placeId, toDay: overPlace.day, toIndex: overPlace.index };
  }

  if (overId === NEW_DAY_DROP_ID) {
    return { placeId, toDay: getNextDay(days), toIndex: 0 };
  }

  const overDay = days.find(({ day }) => getDayDropId(day) === overId);

  return overDay
    ? { placeId, toDay: overDay.day, toIndex: overDay.places.length }
    : null;
};
