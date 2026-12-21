import { getPhotoUri } from '../../../../../services/googlePlaces.ts';
import { guardPhoto } from '../../../_lib/guard.ts';

const PLACE_ID_PATTERN = /^[A-Za-z0-9_-]+$/;
const PHOTO_CACHE_CONTROL = 'public, max-age=3600';
const STATUS_REDIRECT = 307;
const STATUS_BAD_REQUEST = 400;
const STATUS_NOT_FOUND = 404;
const STATUS_BAD_GATEWAY = 502;

export const GET = async (
  request: Request,
  { params }: RouteContext<'/api/places/[googlePlaceId]/photo'>,
) => {
  const blocked = guardPhoto(request);

  if (blocked) {
    return blocked;
  }

  const { googlePlaceId } = await params;

  if (!PLACE_ID_PATTERN.test(googlePlaceId)) {
    return new Response(null, { status: STATUS_BAD_REQUEST });
  }

  try {
    const photoUri = await getPhotoUri(googlePlaceId);

    if (!photoUri) {
      return new Response(null, { status: STATUS_NOT_FOUND });
    }

    return new Response(null, {
      status: STATUS_REDIRECT,
      headers: { Location: photoUri, 'Cache-Control': PHOTO_CACHE_CONTROL },
    });
  } catch {
    return new Response(null, { status: STATUS_BAD_GATEWAY });
  }
};
