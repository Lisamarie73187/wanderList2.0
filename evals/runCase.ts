import { planDay } from '../src/services/planDay.ts';
import type { DayPlan, PlanStep } from '../src/types/dayPlan.ts';
import { scoreRun } from './scorers.ts';
import { collectToolProblems } from './toolProblems.ts';
import type { EvalCase, EvalRun } from './types.ts';

interface PlanAttempt {
  plan: DayPlan | null;
  error: string | null;
}

const tryPlan = (
  { request }: EvalCase,
  onStep: (step: PlanStep) => void,
): Promise<PlanAttempt> =>
  planDay(request, onStep).then(
    (plan) => ({ plan, error: null }),
    (error: unknown) => ({
      plan: null,
      error: error instanceof Error ? error.message : String(error),
    }),
  );

export const runCase = async (evalCase: EvalCase): Promise<EvalRun> => {
  const steps: PlanStep[] = [];
  const startedAt = performance.now();
  const { result, problems } = await collectToolProblems(() =>
    tryPlan(evalCase, (step) => steps.push(step)),
  );
  const { plan, error } = result;

  return {
    caseId: evalCase.id,
    seconds: (performance.now() - startedAt) / 1000,
    error,
    problems,
    plan,
    ...scoreRun(evalCase, plan, steps),
  };
};
