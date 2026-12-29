import { useMutation } from '@tanstack/react-query';
import { getAiFailure } from '../../../../../services/aiRequestError.ts';
import { fetchDayPlan } from '../../../../../services/dayPlan.ts';
import type { Place } from '../../../../../types/place.ts';
import { buildDayPlanRequest } from '../../../../../utils/buildDayPlanRequest.ts';
import {
  MAX_PLAN_STOPS,
  MIN_PLAN_STOPS,
} from '../../../../../utils/parseDayPlanRequest.ts';

export const usePlanDay = (
  places: Place[],
  day: number,
  startDate: string | null,
) => {
  const planMutation = useMutation({
    mutationFn: () => fetchDayPlan(buildDayPlanRequest(places, day, startDate)),
  });
  const stopCount = places.filter((place) => place.day === day).length;

  return {
    planDay: () => planMutation.mutate(),
    plan: planMutation.data ?? null,
    isPlanning: planMutation.isPending,
    failure: getAiFailure(planMutation.error),
    canPlan: stopCount >= MIN_PLAN_STOPS && stopCount <= MAX_PLAN_STOPS,
    dismiss: planMutation.reset,
  };
};
