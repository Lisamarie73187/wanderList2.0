import type { Place } from '../types/place.ts';

export const getChangedPlaces = (before: Place[], after: Place[]): Place[] => {
  const beforeById = new Map(before.map((place) => [place.id, place]));

  return after.filter((place) => {
    const original = beforeById.get(place.id);

    return (
      original?.day !== place.day || original.order_index !== place.order_index
    );
  });
};
