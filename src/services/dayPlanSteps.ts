import type Anthropic from '@anthropic-ai/sdk';
import type { DayPlanRequest, PlanStep } from '../types/dayPlan.ts';
import { parseOpenHoursInput } from '../utils/parseOpenHoursInput.ts';
import {
  GET_OPEN_HOURS_TOOL_NAME,
  SUBMIT_PLAN_TOOL_NAME,
} from './dayPlanTools.ts';

type StepReader = (
  call: Anthropic.ToolUseBlock,
  request: DayPlanRequest,
) => PlanStep;

const readHoursStep: StepReader = (call, request) => {
  const check = parseOpenHoursInput(call.input, request.stops);

  return { kind: 'hours', stopName: check.isValid ? check.stop.name : null };
};

const readSubmitStep: StepReader = () => ({ kind: 'checking', stopName: null });

const STEP_READERS: Record<string, StepReader> = {
  [GET_OPEN_HOURS_TOOL_NAME]: readHoursStep,
  [SUBMIT_PLAN_TOOL_NAME]: readSubmitStep,
};

export const getPlanStep = (
  call: Anthropic.ToolUseBlock,
  request: DayPlanRequest,
): PlanStep | null =>
  Object.hasOwn(STEP_READERS, call.name)
    ? STEP_READERS[call.name](call, request)
    : null;
