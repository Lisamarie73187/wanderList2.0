import type { PlaceSuggestion } from '../types/placeSuggestion.ts';
import { GOOGLE_PLACES_BASE_URL, fetchJson, getApiKey } from './googleApi.ts';

const MAX_SUGGESTIONS = 5;
const BIAS_RADIUS_METERS = 50000;

interface AutocompleteResponse {
  suggestions?: {
    placePrediction?: {
      placeId: string;
      structuredFormat?: {
        mainText: { text: string };
        secondaryText?: { text: string };
      };
    };
  }[];
}

export interface SearchBias {
  lat: number;
  lng: number;
}

export interface SearchPlacesInput {
  query: string;
  sessionToken: string;
  bias: SearchBias | null;
}

export const searchPlaces = async ({
  query,
  sessionToken,
  bias,
}: SearchPlacesInput): Promise<PlaceSuggestion[]> => {
  const body = {
    input: query,
    sessionToken,
    ...(bias && {
      locationBias: {
        circle: {
          center: { latitude: bias.lat, longitude: bias.lng },
          radius: BIAS_RADIUS_METERS,
        },
      },
    }),
  };
  const response = await fetchJson<AutocompleteResponse>(
    `${GOOGLE_PLACES_BASE_URL}/places:autocomplete`,
    getApiKey(),
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    },
  );

  return (response?.suggestions ?? [])
    .flatMap(({ placePrediction }) =>
      placePrediction?.structuredFormat
        ? [
            {
              placeId: placePrediction.placeId,
              ...placePrediction.structuredFormat,
            },
          ]
        : [],
    )
    .slice(0, MAX_SUGGESTIONS)
    .map(({ placeId, mainText, secondaryText }) => ({
      googlePlaceId: placeId,
      name: mainText.text,
      address: secondaryText?.text ?? '',
    }));
};
