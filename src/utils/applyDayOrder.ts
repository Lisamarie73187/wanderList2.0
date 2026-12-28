import type { Place } from '../types/place.ts';

const hasSameIds = (dayIds: string[], orderedIds: string[]): boolean =>
  dayIds.length === orderedIds.length &&
  new Set(orderedIds).size === orderedIds.length &&
  dayIds.every((id) => orderedIds.includes(id));

export const applyDayOrder = (
  places: Place[],
  day: number,
  orderedIds: string[],
): Place[] => {
  const dayIds = places
    .filter((place) => place.day === day)
    .map(({ id }) => id);

  if (!hasSameIds(dayIds, orderedIds)) {
    return places;
  }

  const orderIndexById = new Map(orderedIds.map((id, index) => [id, index]));

  return places.map((place) => {
    const orderIndex = orderIndexById.get(place.id);

    return orderIndex === undefined || place.day !== day
      ? place
      : { ...place, order_index: orderIndex };
  });
};
