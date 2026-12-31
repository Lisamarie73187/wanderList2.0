import type { PlaceDetails } from '../types/placeDetails.ts';
import {
  GOOGLE_PLACES_BASE_URL,
  GoogleApiError,
  fetchJson,
  getApiKey,
  withRequestSlot,
} from './googleApi.ts';

const FIELD_MASK = [
  'id',
  'displayName',
  'formattedAddress',
  'location',
  'rating',
  'userRatingCount',
  'primaryTypeDisplayName',
  'nationalPhoneNumber',
  'websiteUri',
  'editorialSummary',
  'regularOpeningHours.weekdayDescriptions',
].join(',');
const HOURS_SEPARATOR = ' | ';

interface DetailsResponse {
  id?: string;
  displayName?: { text: string };
  formattedAddress?: string;
  location?: { latitude: number; longitude: number };
  rating?: number;
  userRatingCount?: number;
  primaryTypeDisplayName?: { text: string };
  nationalPhoneNumber?: string;
  websiteUri?: string;
  editorialSummary?: { text: string };
  regularOpeningHours?: { weekdayDescriptions?: string[] };
}

const toPlaceDetails = (
  googlePlaceId: string,
  response: DetailsResponse,
): PlaceDetails => {
  const { displayName, formattedAddress, location } = response;

  if (!displayName || !formattedAddress || !location) {
    throw new GoogleApiError(
      'Google returned an incomplete place.',
      'upstream',
    );
  }

  return {
    google_place_id: response.id ?? googlePlaceId,
    name: displayName.text,
    address: formattedAddress,
    lat: location.latitude,
    lng: location.longitude,
    rating: response.rating ?? null,
    review_count: response.userRatingCount ?? null,
    category: response.primaryTypeDisplayName?.text ?? null,
    phone: response.nationalPhoneNumber ?? null,
    website: response.websiteUri ?? null,
    description: response.editorialSummary?.text ?? null,
    hours:
      response.regularOpeningHours?.weekdayDescriptions?.join(
        HOURS_SEPARATOR,
      ) || null,
  };
};

export const getPlaceDetails = async (
  googlePlaceId: string,
  sessionToken: string,
): Promise<PlaceDetails | null> => {
  const response = await withRequestSlot(() =>
    fetchJson<DetailsResponse>(
      `${GOOGLE_PLACES_BASE_URL}/places/${googlePlaceId}?sessionToken=${sessionToken}`,
      getApiKey(),
      { headers: { 'X-Goog-FieldMask': FIELD_MASK } },
    ),
  );

  return response ? toPlaceDetails(googlePlaceId, response) : null;
};
