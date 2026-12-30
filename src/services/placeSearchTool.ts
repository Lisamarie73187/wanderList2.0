import type { DayPlanStop } from '../types/dayPlan.ts';
import type { ExplorePlace } from '../types/explorePlace.ts';
import { getStopsArea } from '../utils/getStopsArea.ts';
import { pickPopularPlaces } from '../utils/pickPopularPlaces.ts';
import { searchExplorePlaces } from './googleTextSearch.ts';

export const MAX_QUERY_LENGTH = 60;
const SHAPE_PROBLEM = 'The input must be an object with a short "query".';
const SEARCH_FAILED =
  'The search failed. Plan the day without suggestions for this gap.';

export interface PlaceSearchOutcome {
  content: string;
  isError: boolean;
  places: ExplorePlace[];
}

const fail = (content: string): PlaceSearchOutcome => ({
  content,
  isError: true,
  places: [],
});

export const readSearchQuery = (input: unknown): string | null => {
  if (typeof input !== 'object' || input === null || !('query' in input)) {
    return null;
  }

  const query = typeof input.query === 'string' ? input.query.trim() : '';

  return query && query.length <= MAX_QUERY_LENGTH ? query : null;
};

const describeForClaude = (places: ExplorePlace[]): string =>
  JSON.stringify(
    places.map((place) => ({
      place_id: place.googlePlaceId,
      name: place.name,
      kind: place.placeType,
      rating: place.rating,
      review_count: place.reviewCount,
      summary: place.summary,
      address: place.address,
    })),
  );

export const runPlaceSearch = async (
  input: unknown,
  stops: DayPlanStop[],
  excludedIds: string[],
): Promise<PlaceSearchOutcome> => {
  const query = readSearchQuery(input);

  if (!query) {
    return fail(SHAPE_PROBLEM);
  }

  try {
    const found = await searchExplorePlaces({
      query,
      area: getStopsArea(stops),
    });
    const places = pickPopularPlaces(found, excludedIds);

    return { content: describeForClaude(places), isError: false, places };
  } catch {
    return fail(SEARCH_FAILED);
  }
};
