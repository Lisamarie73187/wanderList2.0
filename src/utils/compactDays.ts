import type { Place } from '../types/place.ts';

export const compactDays = (places: Place[]): Place[] => {
  const sortedDays = [...new Set(places.map((place) => place.day))].toSorted(
    (first, second) => first - second,
  );
  const compactedDay = new Map(
    sortedDays.map((day, index) => [day, index + 1]),
  );

  return places.map((place) => ({
    ...place,
    day: compactedDay.get(place.day) ?? place.day,
  }));
};
