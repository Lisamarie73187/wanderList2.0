import type Anthropic from '@anthropic-ai/sdk';
import type { DayPlan, DayPlanRequest } from '../types/dayPlan.ts';
import { getOpenHours } from '../utils/getOpenHours.ts';
import { parseDayPlan } from '../utils/parseDayPlan.ts';
import { parseOpenHoursInput } from '../utils/parseOpenHoursInput.ts';
import {
  GET_OPEN_HOURS_TOOL_NAME,
  SUBMIT_PLAN_TOOL_NAME,
} from './dayPlanTools.ts';

const MAX_ECHOED_NAME_LENGTH = 40;
const PLAN_ACCEPTED = 'Plan accepted.';

export interface ToolOutcome {
  result: Anthropic.ToolResultBlockParam;
  plan: DayPlan | null;
}

type ToolHandler = (
  call: Anthropic.ToolUseBlock,
  request: DayPlanRequest,
) => ToolOutcome;

const answer = (
  call: Anthropic.ToolUseBlock,
  content: string,
  isError: boolean,
  plan: DayPlan | null = null,
): ToolOutcome => ({
  result: {
    type: 'tool_result',
    tool_use_id: call.id,
    content,
    is_error: isError,
  },
  plan,
});

const answerOpenHours: ToolHandler = (call, request) => {
  const check = parseOpenHoursInput(call.input, request.stops);

  return check.isValid
    ? answer(
        call,
        JSON.stringify(
          getOpenHours(check.stop, request.weekday, check.minutes),
        ),
        false,
      )
    : answer(call, check.problem, true);
};

const answerSubmitPlan: ToolHandler = (call, request) => {
  const check = parseDayPlan(call.input, request.stops, request.fixedIds);

  return check.isValid
    ? answer(call, PLAN_ACCEPTED, false, check.plan)
    : answer(call, check.problem, true);
};

const TOOL_HANDLERS: Record<string, ToolHandler> = {
  [GET_OPEN_HOURS_TOOL_NAME]: answerOpenHours,
  [SUBMIT_PLAN_TOOL_NAME]: answerSubmitPlan,
};

export const runTool = (
  call: Anthropic.ToolUseBlock,
  request: DayPlanRequest,
): ToolOutcome =>
  Object.hasOwn(TOOL_HANDLERS, call.name)
    ? TOOL_HANDLERS[call.name](call, request)
    : answer(
        call,
        `There is no tool called "${call.name.slice(0, MAX_ECHOED_NAME_LENGTH)}".`,
        true,
      );
