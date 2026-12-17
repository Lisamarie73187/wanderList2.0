import { searchPlaces } from '../../../../services/googleAutocomplete.ts';
import {
  isSessionToken,
  isValidQuery,
  parseBias,
} from '../../../../utils/parseSearchParams.ts';

const NO_STORE = 'no-store';
const STATUS_BAD_REQUEST = 400;
const STATUS_BAD_GATEWAY = 502;

export const GET = async (request: Request) => {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');
  const token = searchParams.get('token');
  const bias = parseBias(searchParams.get('lat'), searchParams.get('lng'));

  if (!isValidQuery(query) || !isSessionToken(token) || bias === undefined) {
    return new Response(null, { status: STATUS_BAD_REQUEST });
  }

  try {
    const suggestions = await searchPlaces({
      query: query.trim(),
      sessionToken: token,
      bias,
    });

    return Response.json(
      { suggestions },
      { headers: { 'Cache-Control': NO_STORE } },
    );
  } catch {
    return new Response(null, { status: STATUS_BAD_GATEWAY });
  }
};
