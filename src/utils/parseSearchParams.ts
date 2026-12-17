const SESSION_TOKEN_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MIN_QUERY_LENGTH = 3;
const MAX_QUERY_LENGTH = 100;

export const isSessionToken = (value: string | null): value is string =>
  value !== null && SESSION_TOKEN_PATTERN.test(value);

export const isValidQuery = (value: string | null): value is string =>
  value !== null &&
  value.trim().length >= MIN_QUERY_LENGTH &&
  value.length <= MAX_QUERY_LENGTH;

export const parseBias = (
  lat: string | null,
  lng: string | null,
): { lat: number; lng: number } | null | undefined => {
  if (lat === null && lng === null) {
    return null;
  }

  const bias = { lat: Number(lat), lng: Number(lng) };

  return Number.isFinite(bias.lat) && Number.isFinite(bias.lng)
    ? bias
    : undefined;
};
