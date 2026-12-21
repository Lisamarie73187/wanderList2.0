import type { PlaceDetails } from '../types/placeDetails.ts';
import { authorizedFetch } from './authorizedFetch.ts';

export const fetchPlaceDetails = async (
  googlePlaceId: string,
  sessionToken: string,
): Promise<PlaceDetails> => {
  const response = await authorizedFetch(
    `/api/places/${encodeURIComponent(googlePlaceId)}/details?token=${sessionToken}`,
  );

  if (!response.ok) {
    throw new Error(`Place details failed with ${response.status}.`);
  }

  const details: PlaceDetails = await response.json();

  return details;
};
