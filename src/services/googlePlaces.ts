import {
  GOOGLE_PLACES_BASE_URL,
  fetchJson,
  getApiKey,
  withRequestSlot,
} from './googleApi.ts';

const PHOTO_MAX_WIDTH_PX = 800;

interface PlacePhotos {
  photos?: { name: string }[];
}

interface PhotoMedia {
  photoUri?: string;
}

const lookUpPhotoUri = async (
  googlePlaceId: string,
): Promise<string | null> => {
  const apiKey = getApiKey();
  const place = await fetchJson<PlacePhotos>(
    `${GOOGLE_PLACES_BASE_URL}/places/${googlePlaceId}?fields=photos`,
    apiKey,
  );
  const photoName = place?.photos?.[0]?.name;

  if (!photoName) {
    return null;
  }

  const media = await fetchJson<PhotoMedia>(
    `${GOOGLE_PLACES_BASE_URL}/${photoName}/media?maxWidthPx=${PHOTO_MAX_WIDTH_PX}&skipHttpRedirect=true`,
    apiKey,
  );

  return media?.photoUri ?? null;
};

export const getPhotoUri = (googlePlaceId: string): Promise<string | null> =>
  withRequestSlot(() => lookUpPhotoUri(googlePlaceId));
