import type { MapArea } from '../types/mapArea.ts';
import type {
  CategoryTile,
  CategoryWithPlace,
} from '../types/suggestionCategory.ts';
import { authorizedFetch } from './authorizedFetch.ts';
import { getMockCategories } from './mocks/exploreMocks.ts';
import { IS_MOCK_EXPLORE } from './mocks/isMockExplore.ts';

const CATEGORIES_URL = '/api/suggestions/categories';

interface CategoriesResponse {
  categories: CategoryWithPlace[];
}

const getPhotoSrc = (googlePlaceId: string): string =>
  `/api/places/${googlePlaceId}/photo`;

export const fetchSuggestionCategories = async (
  area: MapArea,
): Promise<CategoryTile[]> => {
  if (IS_MOCK_EXPLORE) {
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

  return body.categories.map(({ label, query, topPlaceId }) => ({
    label,
    query,
    photoSrc: topPlaceId ? getPhotoSrc(topPlaceId) : null,
  }));
};
