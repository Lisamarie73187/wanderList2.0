import type { MapArea } from '../types/mapArea.ts';
import { parseMapArea } from './parseMapArea.ts';

export const MIN_QUERY_LENGTH = 2;
export const MAX_QUERY_LENGTH = 80;

export interface ExploreRequest {
  query: string;
  area: MapArea;
}

export const parseExploreRequest = (body: unknown): ExploreRequest | null => {
  if (typeof body !== 'object' || body === null) {
    return null;
  }

  const rawQuery: unknown = (body as Record<string, unknown>).query;
  const query = typeof rawQuery === 'string' ? rawQuery.trim() : '';
  const area = parseMapArea(body);

  if (
    !area ||
    query.length < MIN_QUERY_LENGTH ||
    query.length > MAX_QUERY_LENGTH
  ) {
    return null;
  }

  return { query, area };
};
