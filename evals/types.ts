import type { DayPlan, DayPlanRequest } from '../src/types/dayPlan.ts';

export interface EvalCase {
  id: string;
  description: string;
  request: DayPlanRequest;
  expectsMealSuggestion: boolean;
  expectsShorterRoute: boolean;
}

export type ScoreName = 'finished' | 'open' | 'distance' | 'meals';

export type Outcome = 'pass' | 'fail' | 'not-scored';

export interface Score {
  outcome: Outcome;
  detail: string;
}

export interface EvalResult {
  scores: Record<ScoreName, Score>;
  retries: number;
}

export interface ToolProblem {
  tool: string;
  problem: string;
  sent: unknown;
}

export interface EvalRun extends EvalResult {
  caseId: string;
  seconds: number;
  error: string | null;
  problems: ToolProblem[];
  plan: DayPlan | null;
}
