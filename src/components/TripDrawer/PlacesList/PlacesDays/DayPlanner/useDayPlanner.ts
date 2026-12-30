import type { Place } from '../../../../../types/place.ts';
import { buildCurrentDayRows } from '../../../../../utils/buildCurrentDayRows.ts';
import { buildSuggestionGroups } from '../../../../../utils/buildSuggestionGroups.ts';
import { formatApplyText } from '../../../../../utils/formatApplyText.ts';
import { useDayPlanSetup } from './useDayPlanSetup.ts';
import { usePlanDay } from './usePlanDay.ts';
import { useSuggestionChoices } from './useSuggestionChoices.ts';

export type DayPlanStep = 'setup' | 'planning' | 'error' | 'review';

export const useDayPlanner = (
  places: Place[],
  day: number,
  startDate: string | null,
) => {
  const planner = usePlanDay(places, day, startDate);
  const setup = useDayPlanSetup(places, day);
  const choices = useSuggestionChoices();
  const stepChecks: [DayPlanStep, boolean][] = [
    ['setup', setup.isOpen],
    ['planning', planner.isPlanning],
    ['error', planner.failure !== null],
    ['review', planner.plan !== null],
  ];
  const step = stepChecks.find(([, isActive]) => isActive)?.[0] ?? null;

  const start = () => {
    planner.dismiss();
    choices.reset();
    setup.open();
  };

  const runPlan = () => {
    planner.planDay(setup.fixedIds);
    setup.close();
  };

  const close = () => {
    setup.close();
    planner.dismiss();
    choices.reset();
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
    suggestionGroups: buildSuggestionGroups(
      planner.plan?.suggestions ?? [],
      choices.chosenIds,
    ),
    toggleSuggestion: choices.toggle,
    reason: planner.plan?.reason ?? '',
    failure: planner.failure,
    isPlanStale: planner.isPlanStale,
    isApplying: planner.isApplying,
    hasApplyError: planner.hasApplyError,
    applyText: formatApplyText(choices.chosenIds.length),
    apply: () => planner.apply(choices.chosenIds),
  };
};

export type DayPlanner = ReturnType<typeof useDayPlanner>;
