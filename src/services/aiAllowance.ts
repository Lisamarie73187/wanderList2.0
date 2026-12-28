import type { AccountKind, AiFeature } from '../types/aiAllowance.ts';
import { getSupabaseForUser } from './supabase.ts';

export const DAILY_AI_POINTS: Record<AccountKind, number> = {
  guest: 10,
  account: 20,
};

export const AI_POINT_COSTS: Record<AiFeature, number> = {
  categories: 1,
  reasons: 1,
  plan: 5,
};

export const spendAiPoints = async (
  accessToken: string,
  feature: AiFeature,
  accountKind: AccountKind,
): Promise<boolean> => {
  const { data, error } = await getSupabaseForUser(accessToken).rpc(
    'spend_ai_points',
    {
      cost: AI_POINT_COSTS[feature],
      daily_limit: DAILY_AI_POINTS[accountKind],
    },
  );

  if (error) {
    throw new Error('The AI allowance could not be checked.');
  }

  return data;
};
