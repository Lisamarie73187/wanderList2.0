import type { PlanStep, PlanStepKind } from '../types/dayPlan.ts';

const STEP_TEXT: Record<PlanStepKind, (stopName: string | null) => string> = {
  reading: () => 'Reading your stops…',
  hours: (stopName) =>
    stopName ? `Checking hours at ${stopName}…` : 'Checking opening hours…',
  checking: () => 'Checking the plan…',
  fixing: () => 'Fixing the order…',
};

export const describePlanStep = ({ kind, stopName }: PlanStep): string =>
  STEP_TEXT[kind](stopName);
