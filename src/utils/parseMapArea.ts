import type { MapArea } from '../types/mapArea.ts';
import { getAreaSizeMiles } from './mapArea.ts';

const MAX_LATITUDE = 90;
const MAX_LONGITUDE = 180;
export const MAX_VIEW_MILES = 300;
export const MAX_AREA_MILES = 500;

const readNumber = (source: object, key: string): number | null => {
  const value: unknown = (source as Record<string, unknown>)[key];

  return typeof value === 'number' && Number.isFinite(value) ? value : null;
};

export const parseMapArea = (body: unknown): MapArea | null => {
  if (typeof body !== 'object' || body === null) {
    return null;
  }

  const north = readNumber(body, 'north');
  const south = readNumber(body, 'south');
  const east = readNumber(body, 'east');
  const west = readNumber(body, 'west');

  if (north === null || south === null || east === null || west === null) {
    return null;
  }

  const isInRange =
    Math.abs(north) <= MAX_LATITUDE &&
    Math.abs(south) <= MAX_LATITUDE &&
    Math.abs(east) <= MAX_LONGITUDE &&
    Math.abs(west) <= MAX_LONGITUDE;

  if (!isInRange || north <= south || east <= west) {
    return null;
  }

  const area = { north, south, east, west };
  const { widthMiles, heightMiles } = getAreaSizeMiles(area);

  return Math.max(widthMiles, heightMiles) <= MAX_AREA_MILES ? area : null;
};
