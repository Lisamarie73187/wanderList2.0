import type { DayPlanRequest } from '../types/dayPlan.ts';
import type { Place } from '../types/place.ts';
import { getTripDayWeekday } from './getTripDayWeekday.ts';

export const buildDayPlanRequest = (
  places: Place[],
  day: number,
  startDate: string | null,
  fixedIds: string[],
  tripPlaces: Place[],
): DayPlanRequest => ({
  weekday: (startDate && getTripDayWeekday(startDate, day)) || null,
  stops: places
    .filter((place) => place.day === day)
    .toSorted((first, second) => first.order_index - second.order_index)
    .map(({ id, name, category, description, hours, address, lat, lng }) => ({
      id,
      name,
      placeType: category,
      summary: description,
      hours,
      address,
      lat,
      lng,
    })),
  fixedIds,
  knownPlaceIds: tripPlaces.flatMap(({ google_place_id }) =>
    google_place_id ? [google_place_id] : [],
  ),
});
