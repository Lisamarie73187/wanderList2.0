import { createRateLimiter } from '../../../services/rateLimiter.ts';
import { getSupabase } from '../../../services/supabase.ts';
import { tooManyRequests, unauthorized } from './responses.ts';

const WINDOW_MS = 60_000;
const LOOKUP_LIMIT_PER_USER = 25;
const LOOKUP_LIMIT_PER_ADDRESS = 100;
const AI_LIMIT_PER_USER = 5;
const AI_LIMIT_PER_ADDRESS = 20;
const PHOTO_LIMIT_PER_ADDRESS = 60;
const AUTHORIZATION_HEADER = 'authorization';
const FORWARDED_FOR_HEADER = 'x-forwarded-for';
const BEARER_PREFIX = 'Bearer ';
const UNKNOWN_CLIENT = 'unknown';

type RateCheck = ReturnType<typeof createRateLimiter>;

interface SessionLimits {
  checkAddress: RateCheck;
  checkUser: RateCheck;
}

const createCheck = (limit: number): RateCheck =>
  createRateLimiter({ limit, windowMs: WINDOW_MS });

const lookupLimits: SessionLimits = {
  checkAddress: createCheck(LOOKUP_LIMIT_PER_ADDRESS),
  checkUser: createCheck(LOOKUP_LIMIT_PER_USER),
};
const aiLimits: SessionLimits = {
  checkAddress: createCheck(AI_LIMIT_PER_ADDRESS),
  checkUser: createCheck(AI_LIMIT_PER_USER),
};
const checkPhotoByAddress = createCheck(PHOTO_LIMIT_PER_ADDRESS);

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

const guardSession = async (
  request: Request,
  { checkAddress, checkUser }: SessionLimits,
): Promise<Response | null> => {
  const byAddress = checkAddress(getClientAddress(request));

  if (!byAddress.isAllowed) {
    return tooManyRequests(byAddress.retryAfterSeconds);
  }

  const userId = await getUserId(request);

  if (!userId) {
    return unauthorized();
  }

  const byUser = checkUser(userId);

  return byUser.isAllowed ? null : tooManyRequests(byUser.retryAfterSeconds);
};

export const guardLookup = (request: Request): Promise<Response | null> =>
  guardSession(request, lookupLimits);

export const guardAi = (request: Request): Promise<Response | null> =>
  guardSession(request, aiLimits);

export const guardPhoto = (request: Request): Response | null => {
  const { isAllowed, retryAfterSeconds } = checkPhotoByAddress(
    getClientAddress(request),
  );

  return isAllowed ? null : tooManyRequests(retryAfterSeconds);
};
