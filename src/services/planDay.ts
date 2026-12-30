import type Anthropic from '@anthropic-ai/sdk';
import type {
  DayPlan,
  DayPlanRequest,
  PlanStep,
  PlanStepListener,
} from '../types/dayPlan.ts';
import { buildDayPlanPrompt } from '../utils/buildDayPlanPrompt.ts';
import { AiError } from './aiCategories.ts';
import { sendPlanTurn } from './aiDayPlan.ts';
import { getPlanStep } from './dayPlanSteps.ts';
import { runToolsInOrder, startPlanRun } from './dayPlanToolHandlers.ts';

export const MAX_AGENT_TURNS = 10;
export const MAX_RUN_MS = 45_000;

const ignoreStep: PlanStepListener = () => {};
const FIXING_STEP: PlanStep = { kind: 'fixing', subject: null };

const isToolUse = (
  block: Anthropic.ContentBlock,
): block is Anthropic.ToolUseBlock => block.type === 'tool_use';

const runAgent = async (
  request: DayPlanRequest,
  signal: AbortSignal,
  onStep: PlanStepListener,
): Promise<DayPlan> => {
  const { system, message } = buildDayPlanPrompt(request);
  const run = startPlanRun(request);
  const messages: Anthropic.MessageParam[] = [
    { role: 'user', content: message },
  ];

  onStep({ kind: 'reading', subject: null });

  for (let turn = 1; turn <= MAX_AGENT_TURNS; turn += 1) {
    const reply = await sendPlanTurn(system, messages, signal);

    if (reply.stop_reason === 'max_tokens') {
      throw new AiError(
        'Claude ran out of room before it finished.',
        'upstream',
      );
    }

    const calls = reply.content.filter(isToolUse);

    if (calls.length === 0) {
      throw new AiError('Claude did not submit a plan.', 'upstream');
    }

    const steps = calls.flatMap((call) => getPlanStep(call, request) ?? []);

    steps.forEach(onStep);

    const outcomes = await runToolsInOrder(calls, run);
    const acceptedPlan = outcomes
      .map(({ plan }) => plan)
      .find((plan) => plan !== null);

    if (acceptedPlan) {
      return acceptedPlan;
    }

    if (steps.some(({ kind }) => kind === 'checking')) {
      onStep(FIXING_STEP);
    }

    messages.push(
      { role: 'assistant', content: reply.content },
      { role: 'user', content: outcomes.map(({ result }) => result) },
    );
  }

  throw new AiError('Claude could not produce a valid plan.', 'upstream');
};

export const planDay = async (
  request: DayPlanRequest,
  onStep: PlanStepListener = ignoreStep,
  callerSignal?: AbortSignal,
): Promise<DayPlan> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), MAX_RUN_MS);

  callerSignal?.addEventListener('abort', () => controller.abort(), {
    once: true,
  });

  try {
    return await runAgent(request, controller.signal, onStep);
  } catch (error) {
    if (controller.signal.aborted) {
      throw new AiError('The plan took too long.', 'upstream');
    }

    throw error;
  } finally {
    clearTimeout(timer);
  }
};
