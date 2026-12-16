import type { NumberedPlace, Place } from '../types/place.ts';

const DAY_COLOR_COUNT = 10;

export interface DayGroup {
  day: number;
  colorIndex: number;
  places: NumberedPlace[];
}

export const groupPlacesByDay = (places: Place[]): DayGroup[] => {
  const sortedPlaces = places.toSorted(
    (first, second) =>
      first.day - second.day || first.order_index - second.order_index,
  );
  const dayGroups: DayGroup[] = [];

  sortedPlaces.forEach((place) => {
    const lastGroup = dayGroups.at(-1);
    const group =
      lastGroup?.day === place.day
        ? lastGroup
        : {
            day: place.day,
            colorIndex: dayGroups.length % DAY_COLOR_COUNT,
            places: [],
          };

    if (group !== lastGroup) {
      dayGroups.push(group);
    }
    group.places.push({ ...place, number: group.places.length + 1 });
  });

  return dayGroups;
};
