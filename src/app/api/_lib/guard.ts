import { spendAiPoints } from '../../../services/aiAllowance.ts';
import type { AccountKind, AiFeature } from '../../../types/aiAllowance.ts';
import { createRateLimiter } from '../../../services/rateLimiter.ts';
import { getSupabase } from '../../../services/supabase.ts';
import { getSecondsUntilUtcMidnight } from '../../../utils/getSecondsUntilUtcMidnight.ts';
import {
  allowanceSpent,
  errorResponse,
  tooManyRequests,
  unauthorized,
} from './responses.ts';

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

interface Session {
  userId: string;
  accessToken: string;
  accountKind: AccountKind;
}

type SessionCheck =
  { blocked: Response; session: null } | { blocked: null; session: Session };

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

const getSession = async (request: Request): Promise<Session | null> => {
  const accessToken = getBearerToken(request);

  if (!accessToken) {
    return null;
  }

  const { data, error } = await getSupabase().auth.getClaims(accessToken);

  if (error || !data) {
    return null;
  }

  return {
    userId: data.claims.sub,
    accessToken,
    accountKind: data.claims.is_anonymous === false ? 'account' : 'guest',
  };
};

const block = (response: Response): SessionCheck => ({
  blocked: response,
  session: null,
});

const getClientAddress = (request: Request): string =>
  request.headers.get(FORWARDED_FOR_HEADER)?.split(',')[0]?.trim() ||
  UNKNOWN_CLIENT;

const guardSession = async (
  request: Request,
  { checkAddress, checkUser }: SessionLimits,
): Promise<SessionCheck> => {
  const byAddress = checkAddress(getClientAddress(request));

  if (!byAddress.isAllowed) {
    return block(tooManyRequests(byAddress.retryAfterSeconds));
  }

  const session = await getSession(request);

  if (!session) {
    return block(unauthorized());
  }

  const byUser = checkUser(session.userId);

  return byUser.isAllowed
    ? { blocked: null, session }
    : block(tooManyRequests(byUser.retryAfterSeconds));
};

export const guardLookup = async (request: Request): Promise<Response | null> =>
  (await guardSession(request, lookupLimits)).blocked;

const spendAllowance = async (
  { accessToken, accountKind }: Session,
  feature: AiFeature,
): Promise<Response | null> => {
  try {
    const isAllowed = await spendAiPoints(accessToken, feature, accountKind);

    return isAllowed
      ? null
      : allowanceSpent(getSecondsUntilUtcMidnight(new Date()));
  } catch (error) {
    return errorResponse(error);
  }
};

export const guardAi = async (
  request: Request,
  feature: AiFeature,
): Promise<Response | null> => {
  const { blocked, session } = await guardSession(request, aiLimits);

  return blocked ?? spendAllowance(session, feature);
};

export const guardPhoto = (request: Request): Response | null => {
  const { isAllowed, retryAfterSeconds } = checkPhotoByAddress(
    getClientAddress(request),
  );

  return isAllowed ? null : tooManyRequests(retryAfterSeconds);
};
