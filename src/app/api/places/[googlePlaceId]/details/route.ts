import { getPlaceDetails } from '../../../../../services/googlePlaceDetails.ts';
import { isSessionToken } from '../../../../../utils/parseSearchParams.ts';
import { guardLookup } from '../../../_lib/guard.ts';
import {
  badRequest,
  errorResponse,
  jsonNoStore,
  notFound,
} from '../../../_lib/responses.ts';

const PLACE_ID_PATTERN = /^[A-Za-z0-9_-]+$/;

export const GET = async (
  request: Request,
  { params }: RouteContext<'/api/places/[googlePlaceId]/details'>,
) => {
  const blocked = await guardLookup(request);

  if (blocked) {
    return blocked;
  }

  const { googlePlaceId } = await params;
  const token = new URL(request.url).searchParams.get('token');

  if (!PLACE_ID_PATTERN.test(googlePlaceId) || !isSessionToken(token)) {
    return badRequest();
  }

  try {
    const details = await getPlaceDetails(googlePlaceId, token);

    return details ? jsonNoStore(details) : notFound();
  } catch (error) {
    return errorResponse(error);
  }
};
