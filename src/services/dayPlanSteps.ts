import type Anthropic from '@anthropic-ai/sdk';
import type { PlanStep } from '../types/dayPlan.ts';
import {
  SEARCH_PLACES_TOOL_NAME,
  SUBMIT_PLAN_TOOL_NAME,
} from './dayPlanTools.ts';
import { readSearchQuery } from './placeSearchTool.ts';

type StepReader = (call: Anthropic.ToolUseBlock) => PlanStep;

const readSearchStep: StepReader = (call) => ({
  kind: 'searching',
  subject: readSearchQuery(call.input),
});

const readSubmitStep: StepReader = () => ({ kind: 'checking', subject: null });

const STEP_READERS: Record<string, StepReader> = {
  [SEARCH_PLACES_TOOL_NAME]: readSearchStep,
  [SUBMIT_PLAN_TOOL_NAME]: readSubmitStep,
};

export const getPlanStep = (call: Anthropic.ToolUseBlock): PlanStep | null =>
  Object.hasOwn(STEP_READERS, call.name) ? STEP_READERS[call.name](call) : null;
