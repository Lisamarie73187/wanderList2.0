import { planDay } from '../../../../services/planDay.ts';
import type { PlanStreamEvent } from '../../../../types/dayPlan.ts';
import { parseDayPlanRequest } from '../../../../utils/parseDayPlanRequest.ts';
import { guardAi } from '../../_lib/guard.ts';
import { readBody } from '../../_lib/readBody.ts';
import { badRequest } from '../../_lib/responses.ts';
import { streamLines } from '../../_lib/streamLines.ts';

export const POST = async (request: Request) => {
  const blocked = await guardAi(request, 'plan');

  if (blocked) {
    return blocked;
  }

  const planRequest = parseDayPlanRequest(await readBody(request));

  if (!planRequest) {
    return badRequest();
  }

  return streamLines<PlanStreamEvent>(async (send) => {
    try {
      const plan = await planDay(
        planRequest,
        (step) => send({ type: 'step', step }),
        request.signal,
      );

      send({ type: 'plan', plan });
    } catch {
      send({ type: 'error' });
    }
  });
};
