import type { DayPlan, DayPlanRequest } from '../types/dayPlan.ts';
import { toAiRequestError } from './aiRequestError.ts';
import { authorizedFetch } from './authorizedFetch.ts';
import { getMockDayPlan } from './mocks/dayPlanMock.ts';
import { IS_MOCK_APIS } from './mocks/isMockApis.ts';

const PLAN_URL = '/api/suggestions/plan';

interface PlanResponse {
  plan: DayPlan;
}

export const fetchDayPlan = async (
  request: DayPlanRequest,
): Promise<DayPlan> => {
  if (IS_MOCK_APIS) {
    return getMockDayPlan(request);
  }

  const response = await authorizedFetch(PLAN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw await toAiRequestError(response);
  }

  const body: PlanResponse = await response.json();

  return body.plan;
};
