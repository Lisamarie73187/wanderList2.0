import type { ExplorePlace } from '../types/explorePlace.ts';
import type { MapArea } from '../types/mapArea.ts';
import { GOOGLE_PLACES_BASE_URL, fetchJson, getApiKey } from './googleApi.ts';

const MAX_RESULTS = 10;
const FIELD_MASK = 'places.id,places.displayName,places.location,places.rating';

interface TextSearchResponse {
  places?: {
    id: string;
    displayName?: { text: string };
    location?: { latitude: number; longitude: number };
    rating?: number;
  }[];
}

export interface SearchExploreInput {
  query: string;
  area: MapArea;
}

export const searchExplorePlaces = async ({
  query,
  area,
}: SearchExploreInput): Promise<ExplorePlace[]> => {
  const body = {
    textQuery: query,
    pageSize: MAX_RESULTS,
    locationRestriction: {
      rectangle: {
        low: { latitude: area.south, longitude: area.west },
        high: { latitude: area.north, longitude: area.east },
      },
    },
  };
  const response = await fetchJson<TextSearchResponse>(
    `${GOOGLE_PLACES_BASE_URL}/places:searchText`,
    getApiKey(),
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-FieldMask': FIELD_MASK,
      },
      body: JSON.stringify(body),
    },
  );

  return (response?.places ?? []).flatMap((place) =>
    place.displayName && place.location
      ? [
          {
            googlePlaceId: place.id,
            name: place.displayName.text,
            rating: place.rating ?? null,
            lat: place.location.latitude,
            lng: place.location.longitude,
          },
        ]
      : [],
  );
};
