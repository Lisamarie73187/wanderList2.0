const SESSION_TOKEN_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MIN_QUERY_LENGTH = 3;
const MAX_QUERY_LENGTH = 100;
const MAX_LATITUDE = 90;
const MAX_LONGITUDE = 180;

export const isSessionToken = (value: string | null): value is string =>
  value !== null && SESSION_TOKEN_PATTERN.test(value);

export const isValidQuery = (value: string | null): value is string =>
  value !== null &&
  value.trim().length >= MIN_QUERY_LENGTH &&
  value.length <= MAX_QUERY_LENGTH;

const parseCoordinate = (value: string, limit: number): number | undefined => {
  const coordinate = value.trim() === '' ? NaN : Number(value);

  return Math.abs(coordinate) <= limit ? coordinate : undefined;
};

export const parseBias = (
  lat: string | null,
  lng: string | null,
): { lat: number; lng: number } | null | undefined => {
  if (lat === null && lng === null) {
    return null;
  }
  if (lat === null || lng === null) {
    return undefined;
  }

  const latitude = parseCoordinate(lat, MAX_LATITUDE);
  const longitude = parseCoordinate(lng, MAX_LONGITUDE);

  return latitude === undefined || longitude === undefined
    ? undefined
    : { lat: latitude, lng: longitude };
};
