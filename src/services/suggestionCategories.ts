import type { MapArea } from '../types/mapArea.ts';
import type { SuggestionCategory } from '../types/suggestionCategory.ts';
import { authorizedFetch } from './authorizedFetch.ts';

const CATEGORIES_URL = '/api/suggestions/categories';
const USE_MOCK_CATEGORIES = true;
const MOCK_DELAY_MS = 1200;
const MOCK_CATEGORIES: SuggestionCategory[] = [
  { label: 'Beaches and Surf Spots', query: 'best beaches' },
  { label: 'Seafood Restaurants', query: 'seafood restaurants' },
  { label: 'Museums and Historic Sites', query: 'museums' },
  { label: 'Craft Breweries', query: 'craft breweries' },
];

const getMockCategories = (): Promise<SuggestionCategory[]> =>
  new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_CATEGORIES), MOCK_DELAY_MS);
  });

interface CategoriesResponse {
  categories: SuggestionCategory[];
}

export const fetchSuggestionCategories = async (
  area: MapArea,
): Promise<SuggestionCategory[]> => {
  if (USE_MOCK_CATEGORIES) {
    return getMockCategories();
  }

  const response = await authorizedFetch(CATEGORIES_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(area),
  });

  if (!response.ok) {
    throw new Error(`Suggestion categories failed with ${response.status}.`);
  }

  const body: CategoriesResponse = await response.json();

  return body.categories;
};
