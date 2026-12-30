import type { AccountKind, AiFeature } from '../types/aiAllowance.ts';
import { getSupabaseForUser } from './supabase.ts';

export const AI_POINT_COSTS: Record<AiFeature, number> = {
  categories: 1,
  reasons: 1,
  plan: 5,
};

const MIN_DAILY_AI_POINTS = Math.max(...Object.values(AI_POINT_COSTS));
const DEFAULT_DAILY_AI_POINTS = 20;
const GUEST_SHARE = 0.5;

const DAILY_SHARE: Record<AccountKind, number> = {
  guest: GUEST_SHARE,
  account: 1,
};

const readDailyPoints = (): number => {
  const configured = Number(process.env.AI_DAILY_POINTS);

  return Number.isInteger(configured) && configured > 0
    ? configured
    : DEFAULT_DAILY_AI_POINTS;
};

export const getDailyAiPoints = (accountKind: AccountKind): number =>
  Math.max(
    MIN_DAILY_AI_POINTS,
    Math.floor(readDailyPoints() * DAILY_SHARE[accountKind]),
  );

export const spendAiPoints = async (
  accessToken: string,
  feature: AiFeature,
  accountKind: AccountKind,
): Promise<boolean> => {
  const { data, error } = await getSupabaseForUser(accessToken).rpc(
    'spend_ai_points',
    {
      cost: AI_POINT_COSTS[feature],
      daily_limit: getDailyAiPoints(accountKind),
    },
  );

  if (error) {
    throw new Error('The AI allowance could not be checked.');
  }

  return data;
};
