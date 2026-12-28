import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AiError } from '../../../../services/aiCategories.ts';
import { planDay } from '../../../../services/planDay.ts';
import { goodPlan, request } from '../../../../test/dayPlanFixtures.ts';
import { guardAi } from '../../_lib/guard.ts';
import { POST } from './route.ts';

vi.mock('../../_lib/guard.ts', () => ({ guardAi: vi.fn() }));
vi.mock('../../../../services/planDay.ts', () => ({ planDay: vi.fn() }));

const post = (body: unknown) =>
  POST(
    new Request('http://localhost/api/suggestions/plan', {
      method: 'POST',
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  );

describe('POST /api/suggestions/plan', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(guardAi).mockResolvedValue(null);
    vi.mocked(planDay).mockResolvedValue(goodPlan);
  });

  it('returns the plan for the day', async () => {
    const response = await post(request);

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ plan: goodPlan });
    expect(planDay).toHaveBeenCalledWith(request);
  });

  it('charges the day plan against the AI allowance', async () => {
    await post(request);

    expect(guardAi).toHaveBeenCalledWith(expect.any(Request), 'plan');
  });

  it('does not let the response be stored', async () => {
    const response = await post(request);

    expect(response.headers.get('Cache-Control')).toBe('no-store');
  });

  it('passes only the fields it knows about to the planner', async () => {
    await post({ ...request, extra: 'x' });

    expect(planDay).toHaveBeenCalledWith(request);
  });

  it.each([
    ['text that is not JSON', 'not json'],
    ['a body that is not a plan request', { stops: 'a,b' }],
    ['a day with one stop', { ...request, stops: [request.stops[0]] }],
    ['a weekday that is not a weekday', { ...request, weekday: 'Funday' }],
  ])('answers 400 for %s and never calls the planner', async (_name, body) => {
    const response = await post(body);

    expect(response.status).toBe(400);
    expect(planDay).not.toHaveBeenCalled();
  });

  it("answers with the guard's response when the user is blocked", async () => {
    vi.mocked(guardAi).mockResolvedValue(new Response(null, { status: 401 }));

    const response = await post(request);

    expect(response.status).toBe(401);
    expect(planDay).not.toHaveBeenCalled();
  });

  it('answers 429 when the user is rate limited', async () => {
    vi.mocked(guardAi).mockResolvedValue(new Response(null, { status: 429 }));

    expect((await post(request)).status).toBe(429);
    expect(planDay).not.toHaveBeenCalled();
  });

  it('answers 502 when the planner fails', async () => {
    vi.mocked(planDay).mockRejectedValue(
      new AiError('The plan took too long.', 'upstream'),
    );

    expect((await post(request)).status).toBe(502);
  });

  it('answers 500 when the API key is not set', async () => {
    vi.mocked(planDay).mockRejectedValue(
      new AiError('ANTHROPIC_API_KEY is not set.', 'config'),
    );

    expect((await post(request)).status).toBe(500);
  });

  it('never sends the raw error text to the browser', async () => {
    vi.mocked(planDay).mockRejectedValue(new Error('secret upstream detail'));

    const response = await post(request);

    expect(await response.text()).toBe('');
  });
});
