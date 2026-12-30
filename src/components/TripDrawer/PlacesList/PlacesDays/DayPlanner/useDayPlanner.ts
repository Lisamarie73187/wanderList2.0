import type { Place } from '../../../../../types/place.ts';
import { buildCurrentDayRows } from '../../../../../utils/buildCurrentDayRows.ts';
import { useDayPlanSetup } from './useDayPlanSetup.ts';
import { usePlanDay } from './usePlanDay.ts';

export type DayPlanStep = 'setup' | 'planning' | 'error' | 'review';

export const useDayPlanner = (
  places: Place[],
  day: number,
  startDate: string | null,
) => {
  const planner = usePlanDay(places, day, startDate);
  const setup = useDayPlanSetup(places, day);
  const stepChecks: [DayPlanStep, boolean][] = [
    ['setup', setup.isOpen],
    ['planning', planner.isPlanning],
    ['error', planner.failure !== null],
    ['review', planner.plan !== null],
  ];
  const step = stepChecks.find(([, isActive]) => isActive)?.[0] ?? null;

  const start = () => {
    planner.dismiss();
    setup.open();
  };

  const runPlan = () => {
    planner.planDay(setup.fixedIds);
    setup.close();
  };

  const close = () => {
    setup.close();
    planner.dismiss();
  };

  return {
    step,
    canPlan: planner.canPlan,
    start,
    runPlan,
    close,
    progressText: planner.progressText,
    setupRows: setup.rows,
    canRunPlan: setup.canRun,
    toggleFixed: setup.toggle,
    currentRows: buildCurrentDayRows(places, day),
    planRows: planner.planRows,
    reason: planner.plan?.reason ?? '',
    failure: planner.failure,
    isPlanStale: planner.isPlanStale,
    isApplying: planner.isApplying,
    hasApplyError: planner.hasApplyError,
    apply: planner.apply,
  };
};

export type DayPlanner = ReturnType<typeof useDayPlanner>;
