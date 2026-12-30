import type { DayPlanRow } from '../types/dayPlan.ts';
import type { Place } from '../types/place.ts';
import { getPlacePhotoSrc } from './getPlacePhotoSrc.ts';

export const buildCurrentDayRows = (
  places: Place[],
  day: number,
): DayPlanRow[] =>
  places
    .filter((place) => place.day === day)
    .toSorted((first, second) => first.order_index - second.order_index)
    .map((place, index) => ({
      id: place.id,
      number: index + 1,
      name: place.name,
      photoSrc: getPlacePhotoSrc(place),
      timeLabel: null,
    }));
