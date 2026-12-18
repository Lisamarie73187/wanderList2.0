import type { Announcements } from '@dnd-kit/core';
import type { DayGroup } from '../../../../../utils/groupPlacesByDay.ts';
import { findPlacePosition } from '../../../../../utils/findPlacePosition.ts';
import { getDayDropId, NEW_DAY_DROP_ID } from './constants.ts';

const describePosition = (days: DayGroup[], placeId: string): string => {
  const position = findPlacePosition(days, placeId);

  return position
    ? `Day ${position.day}, position ${position.index + 1} of ${position.dayPlaceCount}`
    : 'its place';
};

const describeTarget = (days: DayGroup[], overId: string): string => {
  const overDay = days.find(({ day }) => getDayDropId(day) === overId);

  if (overId === NEW_DAY_DROP_ID) {
    return 'a new day';
  }

  return overDay ? `Day ${overDay.day}` : describePosition(days, overId);
};

const getName = (days: DayGroup[], placeId: string): string =>
  findPlacePosition(days, placeId)?.place.name ?? 'Place';

export const getAnnouncements = (days: DayGroup[]): Announcements => ({
  onDragStart: ({ active }) =>
    `Picked up ${getName(days, String(active.id))}. It is at ${describePosition(days, String(active.id))}.`,
  onDragOver: ({ active, over }) =>
    over
      ? `${getName(days, String(active.id))} is over ${describeTarget(days, String(over.id))}.`
      : undefined,
  onDragEnd: ({ active, over }) =>
    over
      ? `Dropped ${getName(days, String(active.id))} on ${describeTarget(days, String(over.id))}.`
      : `${getName(days, String(active.id))} was dropped where it started.`,
  onDragCancel: ({ active }) =>
    `Move cancelled. ${getName(days, String(active.id))} is back where it started.`,
});
