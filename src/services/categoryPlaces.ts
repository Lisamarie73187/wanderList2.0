import type { MapArea } from '../types/mapArea.ts';
import type {
  CategoryWithPlace,
  SuggestionCategory,
} from '../types/suggestionCategory.ts';
import { findTopPlaceId } from './googleTextSearch.ts';

export const attachTopPlaces = async (
  categories: SuggestionCategory[],
  area: MapArea,
): Promise<CategoryWithPlace[]> => {
  const lookups = await Promise.allSettled(
    categories.map(({ query }) => findTopPlaceId({ query, area })),
  );

  return categories.map((category, index) => {
    const lookup = lookups[index];

    return {
      ...category,
      topPlaceId: lookup.status === 'fulfilled' ? lookup.value : null,
    };
  });
};
