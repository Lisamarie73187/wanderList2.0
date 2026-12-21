import type { Coordinate } from '../types/coordinate.ts';
import {
  formatAreaName,
  type GeocodeFeature,
} from '../utils/formatAreaName.ts';

const GEOCODE_URL = 'https://api.mapbox.com/search/geocode/v6/reverse';
const FEATURE_TYPES = 'locality,place,district,region';
const REQUEST_TIMEOUT_MS = 5000;

interface GeocodeResponse {
  features?: GeocodeFeature[];
}

export const getAreaName = async ({
  lat,
  lng,
}: Coordinate): Promise<string | null> => {
  const accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  if (!accessToken) {
    throw new Error('NEXT_PUBLIC_MAPBOX_TOKEN is not set.');
  }

  const params = new URLSearchParams({
    longitude: String(lng),
    latitude: String(lat),
    types: FEATURE_TYPES,
    access_token: accessToken,
  });
  const response = await fetch(`${GEOCODE_URL}?${params}`, {
    cache: 'no-store',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`Area lookup failed with ${response.status}.`);
  }

  const body: GeocodeResponse = await response.json();

  return formatAreaName(body.features ?? []);
};
