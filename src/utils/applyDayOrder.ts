import type { Place } from '../types/place.ts';
import { hasSameIds } from './hasSameIds.ts';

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
