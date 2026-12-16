import type { Place } from '../types/place.ts';

const PHOTO_PATH = (googlePlaceId: string): string =>
  `/api/places/${googlePlaceId}/photo`;

export const getPlacePhotoSrc = (place: Place): string | null => {
  if (place.photo_url) return place.photo_url;
  if (place.google_place_id) return PHOTO_PATH(place.google_place_id);
  return null;
};
