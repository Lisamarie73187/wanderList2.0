import type { ExplorePlace } from '../types/explorePlace.ts';
import type { ExploreResult } from '../types/exploreResult.ts';
import type { MapArea } from '../types/mapArea.ts';
import { authorizedFetch } from './authorizedFetch.ts';
import { getMockPlaces } from './mocks/exploreMocks.ts';
import { IS_MOCK_EXPLORE } from './mocks/isMockExplore.ts';

const EXPLORE_URL = '/api/places/explore';

interface ExploreResponse {
  places: ExplorePlace[];
}

const getPhotoSrc = (googlePlaceId: string): string =>
  `/api/places/${googlePlaceId}/photo`;

export const fetchExplorePlaces = async (
  query: string,
  area: MapArea,
): Promise<ExploreResult[]> => {
  if (IS_MOCK_EXPLORE) {
    return getMockPlaces(area);
  }

  const response = await authorizedFetch(EXPLORE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...area, query }),
  });

  if (!response.ok) {
    throw new Error(`Explore places failed with ${response.status}.`);
  }

  const body: ExploreResponse = await response.json();

  return body.places.map((place) => ({
    ...place,
    photoSrc: getPhotoSrc(place.googlePlaceId),
  }));
};
