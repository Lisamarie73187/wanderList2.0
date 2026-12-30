import type {
  DayPlan,
  DayPlanRequest,
  PlanStepListener,
  PlanStreamEvent,
} from '../types/dayPlan.ts';
import { takeCompleteLines } from '../utils/takeCompleteLines.ts';
import { AiRequestError, toAiRequestError } from './aiRequestError.ts';
import { authorizedFetch } from './authorizedFetch.ts';
import { getMockDayPlan } from './mocks/dayPlanMock.ts';
import { IS_MOCK_APIS } from './mocks/isMockApis.ts';

const PLAN_URL = '/api/suggestions/plan';

const ignoreStep: PlanStepListener = () => {};

const readEvents = async (
  body: ReadableStream<Uint8Array>,
  onEvent: (event: PlanStreamEvent) => void,
): Promise<void> => {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let rest = '';
  let chunk = await reader.read();

  while (!chunk.done) {
    const complete = takeCompleteLines(
      rest + decoder.decode(chunk.value, { stream: true }),
    );

    rest = complete.rest;
    complete.lines.forEach((line) => onEvent(JSON.parse(line)));
    chunk = await reader.read();
  }

  takeCompleteLines(`${rest}${decoder.decode()}\n`).lines.forEach((line) =>
    onEvent(JSON.parse(line)),
  );
};

export const fetchDayPlan = async (
  request: DayPlanRequest,
  onStep: PlanStepListener = ignoreStep,
  signal?: AbortSignal,
): Promise<DayPlan> => {
  if (IS_MOCK_APIS) {
    return getMockDayPlan(request, onStep);
  }

  const response = await authorizedFetch(PLAN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
    signal,
  });

  if (!response.ok || !response.body) {
    throw await toAiRequestError(response);
  }

  const events: PlanStreamEvent[] = [];

  await readEvents(response.body, (event) => {
    events.push(event);

    if (event.type === 'step') {
      onStep(event.step);
    }
  });

  const planEvent = events.find((event) => event.type === 'plan');

  if (!planEvent) {
    throw new AiRequestError('failed', response.status);
  }

  return planEvent.plan;
};
