import type { ExploreResult } from '../types/exploreResult.ts';
import type { PlaceReason } from '../types/placeFacts.ts';
import { authorizedFetch } from './authorizedFetch.ts';
import { getMockReasons } from './mocks/exploreMocks.ts';
import { IS_MOCK_EXPLORE } from './mocks/isMockExplore.ts';

const REASONS_URL = '/api/suggestions/reasons';

interface ReasonsResponse {
  reasons: PlaceReason[];
}

export const fetchPlaceReasons = async (
  category: string,
  places: ExploreResult[],
): Promise<PlaceReason[]> => {
  if (IS_MOCK_EXPLORE) {
    return getMockReasons();
  }

  const response = await authorizedFetch(REASONS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      category,
      places: places.map(
        ({ googlePlaceId, name, placeType, summary, address }) => ({
          id: googlePlaceId,
          name,
          placeType,
          summary,
          address,
        }),
      ),
    }),
  });

  if (!response.ok) {
    throw new Error(`Place reasons failed with ${response.status}.`);
  }

  const body: ReasonsResponse = await response.json();

  return body.reasons;
};
