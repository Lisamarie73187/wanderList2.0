import type { MapArea } from '../types/mapArea.ts';

export const queryKeys = {
  trips: () => ['trips'] as const,
  placeSearch: (query: string, lat?: number, lng?: number) =>
    ['place-search', query, lat, lng] as const,
  trip: (tripId: string) => ['trip', tripId] as const,
  places: (tripId: string) => ['places', tripId] as const,
  driveLegs: (path: string) => ['drive-legs', path] as const,
  suggestionCategories: (area: MapArea | null) =>
    ['suggestion-categories', area] as const,
  explorePlaces: (query: string | null, area: MapArea | null) =>
    ['explore-places', query, area] as const,
  placeReasons: (category: string | null, placeIds: string[]) =>
    ['place-reasons', category, placeIds] as const,
  route: (path: string) => ['route', path] as const,
};
