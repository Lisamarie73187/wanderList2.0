import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useTripPlaces } from '../../../../../hooks/useTripPlaces.ts';
import { getAiFailure } from '../../../../../services/aiRequestError.ts';
import { fetchDayPlan } from '../../../../../services/dayPlan.ts';
import type { Place } from '../../../../../types/place.ts';
import { buildDayPlanRequest } from '../../../../../utils/buildDayPlanRequest.ts';
import { hasSameIds } from '../../../../../utils/hasSameIds.ts';
import { buildDayPlanRows } from '../../../../../utils/buildDayPlanRows.ts';
import {
  MAX_PLAN_STOPS,
  MIN_PLAN_STOPS,
} from '../../../../../utils/parseDayPlanRequest.ts';

export const usePlanDay = (
  places: Place[],
  day: number,
  startDate: string | null,
) => {
  const { reorderDay, isSaving } = useTripPlaces();
  const [hasApplyError, setHasApplyError] = useState(false);
  const planMutation = useMutation({
    mutationFn: (fixedIds: string[]) =>
      fetchDayPlan(buildDayPlanRequest(places, day, startDate, fixedIds)),
  });
  const dayIds = places
    .filter((place) => place.day === day)
    .map(({ id }) => id);
  const plan = planMutation.data ?? null;
  const planIds = plan ? plan.order.map(({ id }) => id) : [];
  const isPlanStale = plan !== null && !hasSameIds(dayIds, planIds);

  const apply = async () => {
    if (!plan || isPlanStale || isSaving) {
      return;
    }

    setHasApplyError(false);

    const isSaved = await reorderDay(day, planIds);

    if (isSaved) {
      planMutation.reset();
    } else {
      setHasApplyError(true);
    }
  };

  const planDay = (fixedIds: string[]) => {
    setHasApplyError(false);
    planMutation.mutate(fixedIds);
  };

  const dismiss = () => {
    setHasApplyError(false);
    planMutation.reset();
  };

  return {
    planDay,
    plan,
    planRows: plan ? buildDayPlanRows(plan, places) : [],
    isPlanning: planMutation.isPending,
    failure: getAiFailure(planMutation.error),
    isPlanStale,
    isApplying: isSaving,
    hasApplyError,
    canPlan: dayIds.length >= MIN_PLAN_STOPS && dayIds.length <= MAX_PLAN_STOPS,
    dismiss,
    apply,
  };
};
