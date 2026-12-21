import { searchPlaces } from '../../../../services/googleAutocomplete.ts';
import {
  isSessionToken,
  isValidQuery,
  parseBias,
} from '../../../../utils/parseSearchParams.ts';
import { guardLookup } from '../../_lib/guard.ts';
import {
  badRequest,
  errorResponse,
  jsonNoStore,
} from '../../_lib/responses.ts';

export const GET = async (request: Request) => {
  const blocked = await guardLookup(request);

  if (blocked) {
    return blocked;
  }

  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');
  const token = searchParams.get('token');
  const bias = parseBias(searchParams.get('lat'), searchParams.get('lng'));

  if (!isValidQuery(query) || !isSessionToken(token) || bias === undefined) {
    return badRequest();
  }

  try {
    const suggestions = await searchPlaces({
      query: query.trim(),
      sessionToken: token,
      bias,
    });

    return jsonNoStore({ suggestions });
  } catch (error) {
    return errorResponse(error);
  }
};
