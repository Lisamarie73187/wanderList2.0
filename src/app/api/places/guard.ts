import { createRateLimiter } from '../../../services/rateLimiter.ts';
import { getSupabase } from '../../../services/supabase.ts';
import { tooManyRequests, unauthorized } from './responses.ts';

const WINDOW_MS = 60_000;
const LOOKUP_LIMIT_PER_USER = 25;
const LOOKUP_LIMIT_PER_ADDRESS = 100;
const PHOTO_LIMIT_PER_ADDRESS = 60;
const AUTHORIZATION_HEADER = 'authorization';
const FORWARDED_FOR_HEADER = 'x-forwarded-for';
const BEARER_PREFIX = 'Bearer ';
const UNKNOWN_CLIENT = 'unknown';

const checkLookupByUser = createRateLimiter({
  limit: LOOKUP_LIMIT_PER_USER,
  windowMs: WINDOW_MS,
});
const checkLookupByAddress = createRateLimiter({
  limit: LOOKUP_LIMIT_PER_ADDRESS,
  windowMs: WINDOW_MS,
});
const checkPhotoByAddress = createRateLimiter({
  limit: PHOTO_LIMIT_PER_ADDRESS,
  windowMs: WINDOW_MS,
});

const getBearerToken = (request: Request): string | null => {
  const header = request.headers.get(AUTHORIZATION_HEADER);

  return header?.startsWith(BEARER_PREFIX)
    ? header.slice(BEARER_PREFIX.length)
    : null;
};

const getUserId = async (request: Request): Promise<string | null> => {
  const token = getBearerToken(request);

  if (!token) {
    return null;
  }

  const { data, error } = await getSupabase().auth.getClaims(token);

  return error || !data ? null : data.claims.sub;
};

const getClientAddress = (request: Request): string =>
  request.headers.get(FORWARDED_FOR_HEADER)?.split(',')[0]?.trim() ||
  UNKNOWN_CLIENT;

export const guardLookup = async (
  request: Request,
): Promise<Response | null> => {
  const byAddress = checkLookupByAddress(getClientAddress(request));

  if (!byAddress.isAllowed) {
    return tooManyRequests(byAddress.retryAfterSeconds);
  }

  const userId = await getUserId(request);

  if (!userId) {
    return unauthorized();
  }

  const byUser = checkLookupByUser(userId);

  return byUser.isAllowed ? null : tooManyRequests(byUser.retryAfterSeconds);
};

export const guardPhoto = (request: Request): Response | null => {
  const { isAllowed, retryAfterSeconds } = checkPhotoByAddress(
    getClientAddress(request),
  );

  return isAllowed ? null : tooManyRequests(retryAfterSeconds);
};
