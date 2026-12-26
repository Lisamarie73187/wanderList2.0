import type { PlaceFacts, ReasonsRequest } from '../types/placeFacts.ts';

export const MAX_REASON_PLACES = 10;
const MAX_CATEGORY_LENGTH = 60;
const MAX_TEXT_LENGTH = 200;
const MAX_RATING = 5;

const readText = (source: Record<string, unknown>, key: string) => {
  const value = source[key];

  return typeof value === 'string' && value.length <= MAX_TEXT_LENGTH
    ? value.trim()
    : null;
};

const readRating = (source: Record<string, unknown>): number | null | false => {
  const value = source.rating;

  if (value === null || value === undefined) {
    return null;
  }

  return typeof value === 'number' &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= MAX_RATING
    ? value
    : false;
};

const parsePlace = (value: unknown): PlaceFacts | null => {
  if (typeof value !== 'object' || value === null) {
    return null;
  }

  const source = value as Record<string, unknown>;
  const id = readText(source, 'id');
  const name = readText(source, 'name');
  const address = readText(source, 'address');
  const rating = readRating(source);

  if (!id || !name || address === null || rating === false) {
    return null;
  }

  return { id, name, rating, address };
};

export const parseReasonsRequest = (body: unknown): ReasonsRequest | null => {
  if (typeof body !== 'object' || body === null) {
    return null;
  }

  const source = body as Record<string, unknown>;
  const category = readText(source, 'category');
  const rawPlaces = source.places;

  if (
    !category ||
    category.length > MAX_CATEGORY_LENGTH ||
    !Array.isArray(rawPlaces) ||
    rawPlaces.length === 0 ||
    rawPlaces.length > MAX_REASON_PLACES
  ) {
    return null;
  }

  const places = rawPlaces.map(parsePlace);

  return places.every((place) => place !== null) ? { category, places } : null;
};
