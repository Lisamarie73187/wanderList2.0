import { getPlaceDetails } from '../../../../../services/googlePlaceDetails.ts';
import { isSessionToken } from '../../../../../utils/parseSearchParams.ts';

const PLACE_ID_PATTERN = /^[A-Za-z0-9_-]+$/;
const NO_STORE = 'no-store';
const STATUS_BAD_REQUEST = 400;
const STATUS_NOT_FOUND = 404;
const STATUS_BAD_GATEWAY = 502;

export const GET = async (
  request: Request,
  { params }: RouteContext<'/api/places/[googlePlaceId]/details'>,
) => {
  const { googlePlaceId } = await params;
  const token = new URL(request.url).searchParams.get('token');

  if (!PLACE_ID_PATTERN.test(googlePlaceId) || !isSessionToken(token)) {
    return new Response(null, { status: STATUS_BAD_REQUEST });
  }

  try {
    const details = await getPlaceDetails(googlePlaceId, token);

    if (!details) {
      return new Response(null, { status: STATUS_NOT_FOUND });
    }

    return Response.json(details, { headers: { 'Cache-Control': NO_STORE } });
  } catch {
    return new Response(null, { status: STATUS_BAD_GATEWAY });
  }
};
