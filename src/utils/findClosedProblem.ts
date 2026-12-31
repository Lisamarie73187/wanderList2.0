import type { DayPlanEntry, DayPlanStop } from '../types/dayPlan.ts';
import { getOpenHours } from './getOpenHours.ts';
import { parseHhmm } from './parseHhmm.ts';

const PERIOD_SEPARATOR = ', ';

export const findClosedProblem = (
  order: DayPlanEntry[],
  stops: DayPlanStop[],
  weekday: string | null,
): string | null => {
  const problems = order.flatMap(({ id, time }) => {
    const stop = stops.find((candidate) => candidate.id === id);
    const minutes = parseHhmm(time);

    if (!stop || minutes === null) {
      return [];
    }

    const { status, open_periods: periods } = getOpenHours(
      stop,
      weekday,
      minutes,
    );

    return status === 'closed' && periods?.length
      ? [
          `"${id}" is closed at ${time}. It is open ${periods.join(PERIOD_SEPARATOR)}.`,
        ]
      : [];
  });

  return problems.length > 0 ? problems.join(' ') : null;
};
