import type { Place } from '../types/place.ts';

export const getNextOrderIndex = (places: Place[], day: number): number => {
  const dayIndexes = places
    .filter((place) => place.day === day)
    .map((place) => place.order_index);

  return dayIndexes.length === 0 ? 0 : Math.max(...dayIndexes) + 1;
};
