import type { PlaceFacts, PlaceReason } from '../types/placeFacts.ts';

const MIN_REASON_LENGTH = 8;
const MAX_REASON_LENGTH = 140;
const NUMBER_PATTERN = /\d+(?:\.\d+)?/g;
const UNSUPPORTED_CLAIMS =
  /\b(rated|rating|ratings|stars?|top-rated|best-rated|open|opens|closed|closes|hours|price|prices|priced|cheap|expensive|affordable|menu|famous|award|awards|winning|since|founded|locals|reviewers?|reviews?)\b|\$/i;

const extractArray = (text: string): unknown[] => {
  const start = text.indexOf('[');
  const end = text.lastIndexOf(']');

  if (start === -1 || end <= start) {
    throw new Error('The AI reply could not be read as reasons.');
  }

  const parsed: unknown = JSON.parse(text.slice(start, end + 1));

  if (!Array.isArray(parsed)) {
    throw new Error('The AI reply could not be read as reasons.');
  }

  return parsed;
};

const getAllowedNumbers = (place: PlaceFacts): Set<string> => {
  const factsText = [place.name, place.address, place.placeType, place.summary]
    .filter(Boolean)
    .join(' ');

  return new Set(factsText.match(NUMBER_PATTERN) ?? []);
};

const isGrounded = (reason: string, place: PlaceFacts): boolean => {
  if (UNSUPPORTED_CLAIMS.test(reason)) {
    return false;
  }

  const allowed = getAllowedNumbers(place);

  return (reason.match(NUMBER_PATTERN) ?? []).every((number) =>
    allowed.has(number),
  );
};

export const parseReasons = (
  text: string,
  places: PlaceFacts[],
): PlaceReason[] => {
  const placesById = new Map(places.map((place) => [place.id, place]));
  const seen = new Set<string>();

  return extractArray(text).flatMap((entry) => {
    if (typeof entry !== 'object' || entry === null) {
      return [];
    }

    const { id, reason } = entry as Record<string, unknown>;
    const place = typeof id === 'string' ? placesById.get(id) : undefined;
    const trimmed = typeof reason === 'string' ? reason.trim() : '';

    if (
      !place ||
      seen.has(place.id) ||
      trimmed.length < MIN_REASON_LENGTH ||
      trimmed.length > MAX_REASON_LENGTH ||
      !isGrounded(trimmed, place)
    ) {
      return [];
    }

    seen.add(place.id);

    return [{ id: place.id, reason: trimmed }];
  });
};
