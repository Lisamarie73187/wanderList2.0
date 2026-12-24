import { searchExplorePlaces } from '../../../../services/googleTextSearch.ts';
import { parseExploreRequest } from '../../../../utils/parseExploreRequest.ts';
import { guardLookup } from '../../_lib/guard.ts';
import { readBody } from '../../_lib/readBody.ts';
import {
  badRequest,
  errorResponse,
  jsonNoStore,
} from '../../_lib/responses.ts';

export const POST = async (request: Request) => {
  const blocked = await guardLookup(request);

  if (blocked) {
    return blocked;
  }

  const exploreRequest = parseExploreRequest(await readBody(request));

  if (!exploreRequest) {
    return badRequest();
  }

  try {
    const places = await searchExplorePlaces(exploreRequest);

    return jsonNoStore({ places });
  } catch (error) {
    return errorResponse(error);
  }
};
