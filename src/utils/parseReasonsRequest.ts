import type { PlaceFacts, ReasonsRequest } from '../types/placeFacts.ts';

export const MAX_REASON_PLACES = 10;
const MAX_CATEGORY_LENGTH = 60;
const MAX_TEXT_LENGTH = 200;
const MAX_SUMMARY_LENGTH = 400;

const readText = (source: Record<string, unknown>, key: string) => {
  const value = source[key];

  return typeof value === 'string' && value.length <= MAX_TEXT_LENGTH
    ? value.trim()
    : null;
};

const readOptionalText = (
  source: Record<string, unknown>,
  key: string,
  maxLength: number,
): string | null | false => {
  const value = source[key];

  if (value === null || value === undefined) {
    return null;
  }

  return typeof value === 'string' && value.length <= maxLength
    ? value.trim() || null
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
  const placeType = readOptionalText(source, 'placeType', MAX_TEXT_LENGTH);
  const summary = readOptionalText(source, 'summary', MAX_SUMMARY_LENGTH);

  if (
    !id ||
    !name ||
    address === null ||
    placeType === false ||
    summary === false
  ) {
    return null;
  }

  return { id, name, placeType, summary, address };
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
