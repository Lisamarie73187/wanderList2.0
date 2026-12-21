import type { SuggestionCategory } from '../types/suggestionCategory.ts';

const MIN_CATEGORIES = 3;
const MAX_CATEGORIES = 4;
const MAX_LABEL_LENGTH = 40;
const MAX_QUERY_LENGTH = 80;
const UNREADABLE_MESSAGE = 'The AI reply could not be read as categories.';

const isText = (value: unknown, maxLength: number): value is string =>
  typeof value === 'string' &&
  value.trim().length > 0 &&
  value.trim().length <= maxLength;

const toCategory = (item: unknown): SuggestionCategory | null => {
  if (
    typeof item !== 'object' ||
    item === null ||
    !('label' in item) ||
    !('query' in item)
  ) {
    return null;
  }

  const { label, query } = item;

  return isText(label, MAX_LABEL_LENGTH) && isText(query, MAX_QUERY_LENGTH)
    ? { label: label.trim(), query: query.trim() }
    : null;
};

const extractJsonArray = (text: string): string => {
  const start = text.indexOf('[');
  const end = text.lastIndexOf(']');

  if (start === -1 || end < start) {
    throw new Error(UNREADABLE_MESSAGE);
  }

  return text.slice(start, end + 1);
};

const parseJson = (json: string): unknown => {
  try {
    return JSON.parse(json);
  } catch {
    throw new Error(UNREADABLE_MESSAGE);
  }
};

export const parseSuggestionCategories = (
  text: string,
): SuggestionCategory[] => {
  const parsed = parseJson(extractJsonArray(text));

  if (!Array.isArray(parsed)) {
    throw new Error(UNREADABLE_MESSAGE);
  }

  const seenLabels = new Set<string>();
  const categories = parsed
    .map(toCategory)
    .filter((category): category is SuggestionCategory => category !== null)
    .filter((category) => {
      const key = category.label.toLowerCase();

      if (seenLabels.has(key)) {
        return false;
      }
      seenLabels.add(key);

      return true;
    })
    .slice(0, MAX_CATEGORIES);

  if (categories.length < MIN_CATEGORIES) {
    throw new Error(UNREADABLE_MESSAGE);
  }

  return categories;
};
