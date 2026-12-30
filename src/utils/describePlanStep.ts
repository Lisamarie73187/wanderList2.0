import type { PlanStep, PlanStepKind } from '../types/dayPlan.ts';

const STEP_TEXT: Record<PlanStepKind, (subject: string | null) => string> = {
  reading: () => 'Reading your stops…',
  hours: (subject) =>
    subject ? `Checking hours at ${subject}…` : 'Checking opening hours…',
  searching: (subject) =>
    subject ? `Searching for ${subject}…` : 'Searching for places…',
  checking: () => 'Checking the plan…',
  fixing: () => 'Fixing the order…',
};

export const describePlanStep = ({ kind, subject }: PlanStep): string =>
  STEP_TEXT[kind](subject);
