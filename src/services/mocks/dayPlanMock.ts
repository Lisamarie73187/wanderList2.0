import type {
  DayPlan,
  DayPlanRequest,
  DayPlanStop,
  PlanStepListener,
} from '../../types/dayPlan.ts';
import { formatHhmm } from '../../utils/formatHhmm.ts';

const STEP_DELAY_MS = 800;
const FIRST_STOP_MINUTES = 9 * 60;
const MINUTES_BETWEEN_STOPS = 60;

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const reverseMovableStops = (
  stops: DayPlanStop[],
  fixedIds: string[],
): DayPlanStop[] => {
  const movable = stops.filter(({ id }) => !fixedIds.includes(id)).toReversed();

  return stops.map((stop) =>
    fixedIds.includes(stop.id) ? stop : (movable.shift() ?? stop),
  );
};

export const getMockDayPlan = async (
  { stops, fixedIds }: DayPlanRequest,
  onStep: PlanStepListener = () => {},
): Promise<DayPlan> => {
  onStep({ kind: 'reading', stopName: null });
  await wait(STEP_DELAY_MS);
  onStep({ kind: 'hours', stopName: stops[0].name });
  await wait(STEP_DELAY_MS);
  onStep({ kind: 'checking', stopName: null });
  await wait(STEP_DELAY_MS);

  const reversed = reverseMovableStops(stops, fixedIds);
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
