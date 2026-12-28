import { planDay } from '../../../../services/planDay.ts';
import { parseDayPlanRequest } from '../../../../utils/parseDayPlanRequest.ts';
import { guardAi } from '../../_lib/guard.ts';
import { readBody } from '../../_lib/readBody.ts';
import {
  badRequest,
  errorResponse,
  jsonNoStore,
} from '../../_lib/responses.ts';

export const POST = async (request: Request) => {
  const blocked = await guardAi(request, 'plan');

  if (blocked) {
    return blocked;
  }

  const planRequest = parseDayPlanRequest(await readBody(request));

  if (!planRequest) {
    return badRequest();
  }

  try {
    const plan = await planDay(planRequest);

    return jsonNoStore({ plan });
  } catch (error) {
    return errorResponse(error);
  }
};
