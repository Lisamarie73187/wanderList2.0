import type Anthropic from '@anthropic-ai/sdk';
import type { DayPlan, DayPlanRequest } from '../types/dayPlan.ts';
import type { ExplorePlace } from '../types/explorePlace.ts';
import { findClosedProblem } from '../utils/findClosedProblem.ts';
import { parseDayPlan } from '../utils/parseDayPlan.ts';
import {
  SEARCH_PLACES_TOOL_NAME,
  SUBMIT_PLAN_TOOL_NAME,
} from './dayPlanTools.ts';
import { runPlaceSearch } from './placeSearchTool.ts';

export const MAX_SEARCHES = 3;
export const MAX_CLOSED_REJECTIONS = 2;
const MAX_ECHOED_NAME_LENGTH = 40;
const PLAN_ACCEPTED = 'Plan accepted.';
const NO_MORE_SEARCHES = `You have used all ${MAX_SEARCHES} searches. Submit the plan with the places you already found.`;

export interface ToolOutcome {
  result: Anthropic.ToolResultBlockParam;
  plan: DayPlan | null;
  places: ExplorePlace[];
}

export interface PlanRun {
  request: DayPlanRequest;
  found: Map<string, ExplorePlace>;
  searchesLeft: number;
  closedRejectionsLeft: number;
}

type ToolHandler = (
  call: Anthropic.ToolUseBlock,
  run: PlanRun,
) => ToolOutcome | Promise<ToolOutcome>;

const answer = (
  call: Anthropic.ToolUseBlock,
  content: string,
  isError: boolean,
  plan: DayPlan | null = null,
  places: ExplorePlace[] = [],
): ToolOutcome => ({
  result: {
    type: 'tool_result',
    tool_use_id: call.id,
    content,
    is_error: isError,
  },
  plan,
  places,
});

const answerSearch: ToolHandler = async (call, { request, searchesLeft }) => {
  if (searchesLeft <= 0) {
    return answer(call, NO_MORE_SEARCHES, true);
  }

  const outcome = await runPlaceSearch(
    call.input,
    request.stops,
    request.knownPlaceIds,
  );

  return answer(call, outcome.content, outcome.isError, null, outcome.places);
};

const answerSubmitPlan: ToolHandler = (call, run) => {
  const { request, found } = run;
  const check = parseDayPlan(
    call.input,
    request.stops,
    request.fixedIds,
    found,
    request.weekday,
  );

  if (!check.isValid) {
    return answer(call, check.problem, true);
  }

  const closedProblem = findClosedProblem(
    check.plan.order,
    request.stops,
    request.weekday,
  );

  if (closedProblem && run.closedRejectionsLeft > 0) {
    run.closedRejectionsLeft -= 1;

    return answer(call, closedProblem, true);
  }

  return answer(call, PLAN_ACCEPTED, false, check.plan);
};

const TOOL_HANDLERS: Record<string, ToolHandler> = {
  [SEARCH_PLACES_TOOL_NAME]: answerSearch,
  [SUBMIT_PLAN_TOOL_NAME]: answerSubmitPlan,
};

export const runTool = async (
  call: Anthropic.ToolUseBlock,
  run: PlanRun,
): Promise<ToolOutcome> =>
  Object.hasOwn(TOOL_HANDLERS, call.name)
    ? TOOL_HANDLERS[call.name](call, run)
    : answer(
        call,
        `There is no tool called "${call.name.slice(0, MAX_ECHOED_NAME_LENGTH)}".`,
        true,
      );

export const startPlanRun = (request: DayPlanRequest): PlanRun => ({
  request,
  found: new Map(),
  searchesLeft: MAX_SEARCHES,
  closedRejectionsLeft: MAX_CLOSED_REJECTIONS,
});

export const runToolsInOrder = async (
  calls: Anthropic.ToolUseBlock[],
  run: PlanRun,
): Promise<ToolOutcome[]> => {
  const outcomes: ToolOutcome[] = [];

  for (const call of calls) {
    const outcome = await runTool(call, run);

    outcome.places.forEach((place) =>
      run.found.set(place.googlePlaceId, place),
    );
    run.searchesLeft -= call.name === SEARCH_PLACES_TOOL_NAME ? 1 : 0;
    outcomes.push(outcome);
  }

  return outcomes;
};
