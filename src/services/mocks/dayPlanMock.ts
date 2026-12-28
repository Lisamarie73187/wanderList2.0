import type { DayPlan, DayPlanRequest } from '../../types/dayPlan.ts';
import { formatHhmm } from '../../utils/formatHhmm.ts';

const PLAN_DELAY_MS = 2500;
const FIRST_STOP_MINUTES = 9 * 60;
const MINUTES_BETWEEN_STOPS = 60;

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

export const getMockDayPlan = async ({
  stops,
}: DayPlanRequest): Promise<DayPlan> => {
  await wait(PLAN_DELAY_MS);

  const reversed = stops.toReversed();
  const first = reversed[0];
  const last = reversed[reversed.length - 1];

  return {
    order: reversed.map(({ id }, index) => ({
      id,
      time: formatHhmm(FIRST_STOP_MINUTES + index * MINUTES_BETWEEN_STOPS),
    })),
    reason: `Starts at ${first.name} and ends at ${last.name}.`,
  };
};
