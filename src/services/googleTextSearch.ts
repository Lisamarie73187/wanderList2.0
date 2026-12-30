import type { ExplorePlace } from '../types/explorePlace.ts';
import type { MapArea } from '../types/mapArea.ts';
import { buildSearchKey } from '../utils/buildSearchKey.ts';
import { GOOGLE_PLACES_BASE_URL, fetchJson, getApiKey } from './googleApi.ts';
import { createTtlCache } from './ttlCache.ts';

const MAX_RESULTS = 10;
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_CACHED_SEARCHES = 2000;

const placesCache = createTtlCache<ExplorePlace[]>({
  ttlMs: CACHE_TTL_MS,
  maxEntries: MAX_CACHED_SEARCHES,
});
const topPlaceCache = createTtlCache<string | null>({
  ttlMs: CACHE_TTL_MS,
  maxEntries: MAX_CACHED_SEARCHES,
});

export const clearTextSearchCaches = () => {
  placesCache.clear();
  topPlaceCache.clear();
};
const FIELD_MASK =
  'places.id,places.displayName,places.formattedAddress,places.location,places.rating,places.userRatingCount,places.websiteUri,places.primaryType,places.primaryTypeDisplayName,places.editorialSummary';

interface TextSearchResponse {
  places?: {
    id: string;
    displayName?: { text: string };
    formattedAddress?: string;
    location?: { latitude: number; longitude: number };
    rating?: number;
    userRatingCount?: number;
    websiteUri?: string;
    primaryType?: string;
    primaryTypeDisplayName?: { text: string };
    editorialSummary?: { text: string };
  }[];
}

const TOP_PLACE_FIELD_MASK = 'places.id';

interface TopPlaceResponse {
  places?: { id: string }[];
}

export interface SearchExploreInput {
  query: string;
  area: MapArea;
}

export const searchExplorePlaces = async ({
  query,
  area,
}: SearchExploreInput): Promise<ExplorePlace[]> => {
  const key = buildSearchKey(query, area);
  const cached = placesCache.get(key);

  if (cached) {
    return cached;
  }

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

  const places = (response?.places ?? []).flatMap((place) =>
    place.displayName && place.location
      ? [
          {
            googlePlaceId: place.id,
            name: place.displayName.text,
            address: place.formattedAddress ?? '',
            rating: place.rating ?? null,
            reviewCount: place.userRatingCount ?? null,
            website: place.websiteUri ?? null,
            primaryType: place.primaryType ?? null,
            placeType: place.primaryTypeDisplayName?.text ?? null,
            summary: place.editorialSummary?.text ?? null,
            lat: place.location.latitude,
            lng: place.location.longitude,
          },
        ]
      : [],
  );

  placesCache.set(key, places);

  return places;
};

export const findTopPlaceId = async ({
  query,
  area,
}: SearchExploreInput): Promise<string | null> => {
  const key = buildSearchKey(query, area);
  const cached = topPlaceCache.get(key);

  if (cached !== undefined) {
    return cached;
  }

  const response = await fetchJson<TopPlaceResponse>(
    `${GOOGLE_PLACES_BASE_URL}/places:searchText`,
    getApiKey(),
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-FieldMask': TOP_PLACE_FIELD_MASK,
      },
      body: JSON.stringify({
        textQuery: query,
        pageSize: 1,
        locationRestriction: {
          rectangle: {
            low: { latitude: area.south, longitude: area.west },
            high: { latitude: area.north, longitude: area.east },
          },
        },
      }),
    },
  );

  const topPlaceId = response?.places?.[0]?.id ?? null;

  topPlaceCache.set(key, topPlaceId);

  return topPlaceId;
};
