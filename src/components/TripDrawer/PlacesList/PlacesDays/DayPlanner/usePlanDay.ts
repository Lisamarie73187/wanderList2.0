import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useTripPlaces } from '../../../../../hooks/useTripPlaces.ts';
import { getAiFailure } from '../../../../../services/aiRequestError.ts';
import { IS_MOCK_APIS } from '../../../../../services/mocks/isMockApis.ts';
import type { PlanStep } from '../../../../../types/dayPlan.ts';
import type { Place } from '../../../../../types/place.ts';
import { buildDayPlanRequest } from '../../../../../utils/buildDayPlanRequest.ts';
import { hasSameIds } from '../../../../../utils/hasSameIds.ts';
import { pickDayPlanAdditions } from '../../../../../utils/pickDayPlanAdditions.ts';
import { buildDayPlanRows } from '../../../../../utils/buildDayPlanRows.ts';
import { describePlanStep } from '../../../../../utils/describePlanStep.ts';
import {
  MAX_PLAN_STOPS,
  MIN_PLAN_STOPS,
} from '../../../../../utils/parseDayPlanRequest.ts';
import { useDayPlanFetch } from './useDayPlanFetch.ts';

const FIRST_STEP: PlanStep = { kind: 'reading', subject: null };

export const usePlanDay = (
  places: Place[],
  day: number,
  startDate: string | null,
) => {
  const { reorderDay, applyDayPlan, isSaving, settledDays } = useTripPlaces();
  const [hasApplyError, setHasApplyError] = useState(false);
  const [step, setStep] = useState<PlanStep>(FIRST_STEP);
  const { fetchPlan, cancel } = useDayPlanFetch();
  const planMutation = useMutation({
    mutationFn: (fixedIds: string[]) =>
      fetchPlan(
        buildDayPlanRequest(
          places,
          day,
          startDate,
          fixedIds,
          settledDays.flatMap(({ places: dayPlaces }) => dayPlaces),
        ),
        setStep,
      ),
  });
  const dayIds = places
    .filter((place) => place.day === day)
    .map(({ id }) => id);
  const plan = planMutation.data ?? null;
  const planIds = plan ? plan.order.map(({ id }) => id) : [];
  const isPlanStale = plan !== null && !hasSameIds(dayIds, planIds);

  const apply = async (chosenIds: string[] = []) => {
    if (!plan || isPlanStale || isSaving) {
      return;
    }

    setHasApplyError(false);

    const additions = IS_MOCK_APIS
      ? []
      : pickDayPlanAdditions(plan.suggestions, chosenIds);
    const isSaved = additions.length
      ? await applyDayPlan({ day, orderedIds: planIds, additions })
      : await reorderDay(day, planIds);

    if (isSaved) {
      planMutation.reset();
    } else {
      setHasApplyError(true);
    }
  };

  const planDay = (fixedIds: string[]) => {
    setHasApplyError(false);
    setStep(FIRST_STEP);
    planMutation.mutate(fixedIds);
  };

  const dismiss = () => {
    cancel();
    setHasApplyError(false);
    planMutation.reset();
  };

  return {
    planDay,
    plan,
    planRows: plan ? buildDayPlanRows(plan, places) : [],
    isPlanning: planMutation.isPending,
    progressText: describePlanStep(step),
    failure: getAiFailure(planMutation.error),
    isPlanStale,
    isApplying: isSaving,
    hasApplyError,
    canPlan: dayIds.length >= MIN_PLAN_STOPS && dayIds.length <= MAX_PLAN_STOPS,
    dismiss,
    apply,
  };
};
