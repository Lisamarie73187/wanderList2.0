import type { PlaceFacts, PlaceReason } from '../types/placeFacts.ts';
import { isGroundedText } from './isGroundedText.ts';

const MIN_REASON_LENGTH = 8;
const MAX_REASON_LENGTH = 140;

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
      !isGroundedText(
        trimmed,
        [place.name, place.address, place.placeType, place.summary],
        [place.name],
      )
    ) {
      return [];
    }

    seen.add(place.id);

    return [{ id: place.id, reason: trimmed }];
  });
};
