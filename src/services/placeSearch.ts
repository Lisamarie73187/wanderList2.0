import type { Coordinate } from '../types/coordinate.ts';
import type { PlaceSuggestion } from '../types/placeSuggestion.ts';
import { authorizedFetch } from './authorizedFetch.ts';

const SEARCH_URL = '/api/places/search';

interface SearchResponse {
  suggestions: PlaceSuggestion[];
}

export interface FetchSuggestionsInput {
  query: string;
  sessionToken: string;
  bias: Coordinate | null;
  signal: AbortSignal;
}

export const fetchSuggestions = async ({
  query,
  sessionToken,
  bias,
  signal,
}: FetchSuggestionsInput): Promise<PlaceSuggestion[]> => {
  const params = new URLSearchParams({ q: query, token: sessionToken });

  if (bias) {
    params.set('lat', String(bias.lat));
    params.set('lng', String(bias.lng));
  }

  const response = await authorizedFetch(`${SEARCH_URL}?${params}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Place search failed with ${response.status}.`);
  }

  const body: SearchResponse = await response.json();

  return body.suggestions;
};
