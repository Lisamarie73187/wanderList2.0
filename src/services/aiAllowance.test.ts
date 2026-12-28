import { beforeEach, describe, expect, it, vi } from 'vitest';
import { spendAiPoints } from './aiAllowance.ts';
import { getSupabaseForUser } from './supabase.ts';

const rpc = vi.fn();

vi.mock('./supabase.ts', () => ({
  getSupabaseForUser: vi.fn(() => ({ rpc })),
}));

describe('spendAiPoints', () => {
  beforeEach(() => {
    rpc.mockReset();
    vi.mocked(getSupabaseForUser).mockClear();
  });

  it('spends the points as the signed-in user', async () => {
    rpc.mockResolvedValue({ data: true, error: null });

    await spendAiPoints('token-1', 'plan', 'account');

    expect(getSupabaseForUser).toHaveBeenCalledWith('token-1');
    expect(rpc).toHaveBeenCalledWith('spend_ai_points', {
      cost: 5,
      daily_limit: 20,
    });
  });

  it('charges one point for categories and for reasons', async () => {
    rpc.mockResolvedValue({ data: true, error: null });

    await spendAiPoints('token-1', 'categories', 'account');
    await spendAiPoints('token-1', 'reasons', 'account');

    expect(rpc).toHaveBeenNthCalledWith(1, 'spend_ai_points', {
      cost: 1,
      daily_limit: 20,
    });
    expect(rpc).toHaveBeenNthCalledWith(2, 'spend_ai_points', {
      cost: 1,
      daily_limit: 20,
    });
  });

  it('gives guests a smaller daily limit than accounts', async () => {
    rpc.mockResolvedValue({ data: true, error: null });

    await spendAiPoints('token-1', 'plan', 'guest');

    expect(rpc).toHaveBeenCalledWith('spend_ai_points', {
      cost: 5,
      daily_limit: 10,
    });
  });

  it('returns true while the allowance lasts', async () => {
    rpc.mockResolvedValue({ data: true, error: null });

    expect(await spendAiPoints('token-1', 'plan', 'account')).toBe(true);
  });

  it('returns false once the allowance is spent', async () => {
    rpc.mockResolvedValue({ data: false, error: null });

    expect(await spendAiPoints('token-1', 'plan', 'account')).toBe(false);
  });

  it('throws when the database cannot be reached', async () => {
    rpc.mockResolvedValue({ data: null, error: { message: 'timeout' } });

    await expect(spendAiPoints('token-1', 'plan', 'account')).rejects.toThrow(
      'The AI allowance could not be checked.',
    );
  });
});
