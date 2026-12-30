import type { ExplorePlace } from '../types/explorePlace.ts';

export const MIN_POPULAR_RATING = 4.3;
export const MIN_POPULAR_REVIEWS = 100;
export const MAX_POPULAR_PLACES = 5;

const isPopular = ({ rating, reviewCount }: ExplorePlace): boolean =>
  (rating ?? 0) >= MIN_POPULAR_RATING &&
  (reviewCount ?? 0) >= MIN_POPULAR_REVIEWS;

export const pickPopularPlaces = (
  places: ExplorePlace[],
  excludedIds: string[],
): ExplorePlace[] =>
  places
    .filter(
      (place) => isPopular(place) && !excludedIds.includes(place.googlePlaceId),
    )
    .toSorted(
      (first, second) => (second.reviewCount ?? 0) - (first.reviewCount ?? 0),
    )
    .slice(0, MAX_POPULAR_PLACES);
