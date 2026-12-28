import { generatePlaceReasons } from '../../../../services/aiReasons.ts';
import { parseReasonsRequest } from '../../../../utils/parseReasonsRequest.ts';
import { guardAi } from '../../_lib/guard.ts';
import { readBody } from '../../_lib/readBody.ts';
import {
  badRequest,
  errorResponse,
  jsonNoStore,
} from '../../_lib/responses.ts';

export const POST = async (request: Request) => {
  const blocked = await guardAi(request, 'reasons');

  if (blocked) {
    return blocked;
  }

  const reasonsRequest = parseReasonsRequest(await readBody(request));

  if (!reasonsRequest) {
    return badRequest();
  }

  try {
    const reasons = await generatePlaceReasons(reasonsRequest);

    return jsonNoStore({ reasons });
  } catch (error) {
    return errorResponse(error);
  }
};
