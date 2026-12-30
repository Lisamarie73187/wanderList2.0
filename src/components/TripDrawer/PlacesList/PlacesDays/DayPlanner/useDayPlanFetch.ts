import { useEffect, useRef } from 'react';
import { fetchDayPlan } from '../../../../../services/dayPlan.ts';
import type {
  DayPlan,
  DayPlanRequest,
  PlanStepListener,
} from '../../../../../types/dayPlan.ts';

interface SavedPlan {
  key: string;
  plan: DayPlan;
}

export const useDayPlanFetch = () => {
  const savedRef = useRef<SavedPlan | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const cancel = () => controllerRef.current?.abort();

  const fetchPlan = async (
    request: DayPlanRequest,
    onStep: PlanStepListener,
  ): Promise<DayPlan> => {
    const key = JSON.stringify(request);

    if (savedRef.current?.key === key) {
      return savedRef.current.plan;
    }

    cancel();

    const controller = new AbortController();

    controllerRef.current = controller;

    const plan = await fetchDayPlan(request, onStep, controller.signal);

    savedRef.current = { key, plan };

    return plan;
  };

  return { fetchPlan, cancel };
};
