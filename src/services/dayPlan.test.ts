import { beforeEach, describe, expect, it, vi } from 'vitest';
import { goodPlan, request } from '../test/dayPlanFixtures.ts';
import { AiRequestError } from './aiRequestError.ts';
import { authorizedFetch } from './authorizedFetch.ts';
import { fetchDayPlan } from './dayPlan.ts';

vi.mock('./authorizedFetch.ts', () => ({ authorizedFetch: vi.fn() }));
vi.mock('./mocks/isMockApis.ts', () => ({ IS_MOCK_APIS: false }));

beforeEach(() => {
  vi.resetAllMocks();
});

describe('fetchDayPlan', () => {
  it('posts the day to the plan route and returns the plan', async () => {
    vi.mocked(authorizedFetch).mockResolvedValue(
      Response.json({ plan: goodPlan }),
    );

    const plan = await fetchDayPlan(request);
    const [url, init] = vi.mocked(authorizedFetch).mock.calls[0];

    expect(url).toBe('/api/suggestions/plan');
    expect(init?.method).toBe('POST');
    expect(JSON.parse(String(init?.body))).toEqual(request);
    expect(plan).toEqual(goodPlan);
  });

  it('says so when the daily allowance is spent', async () => {
    vi.mocked(authorizedFetch).mockResolvedValue(
      Response.json({ error: 'ai_allowance_spent' }, { status: 429 }),
    );

    await expect(fetchDayPlan(request)).rejects.toMatchObject({
      failure: 'allowance_spent',
    });
  });

  it('throws an AI request error when the plan fails', async () => {
    vi.mocked(authorizedFetch).mockResolvedValue(
      new Response(null, { status: 502 }),
    );

    await expect(fetchDayPlan(request)).rejects.toBeInstanceOf(AiRequestError);
  });
});
