import type { DayPlan, DayPlanRow } from '../types/dayPlan.ts';
import type { Place } from '../types/place.ts';
import { formatPlanTime } from './formatPlanTime.ts';

export const buildDayPlanRows = (
  plan: DayPlan,
  places: Place[],
): DayPlanRow[] =>
  plan.order.flatMap(({ id, time }, index) => {
    const place = places.find((candidate) => candidate.id === id);

    return place
      ? [
          {
            id,
            number: index + 1,
            name: place.name,
            timeLabel: formatPlanTime(time) ?? time,
          },
        ]
      : [];
  });
