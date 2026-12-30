import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AiError } from '../../../../services/aiCategories.ts';
import { planDay } from '../../../../services/planDay.ts';
import { goodPlan, request } from '../../../../test/dayPlanFixtures.ts';
import { guardAi } from '../../_lib/guard.ts';
import { POST } from './route.ts';

vi.mock('../../_lib/guard.ts', () => ({ guardAi: vi.fn() }));
vi.mock('../../../../services/planDay.ts', () => ({ planDay: vi.fn() }));

const readLines = async (response: Response): Promise<unknown[]> =>
  (await response.text())
    .trim()
    .split('\n')
    .map((line) => JSON.parse(line));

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

  it('streams the steps, then the plan', async () => {
    vi.mocked(planDay).mockImplementation(async (_request, onStep) => {
      onStep?.({ kind: 'reading', stopName: null });
      onStep?.({ kind: 'hours', stopName: 'Red Hills Market' });

      return goodPlan;
    });

    const response = await post(request);

    expect(response.status).toBe(200);
    expect(response.headers.get('Content-Type')).toBe('application/x-ndjson');
    expect(await readLines(response)).toEqual([
      { type: 'step', step: { kind: 'reading', stopName: null } },
      { type: 'step', step: { kind: 'hours', stopName: 'Red Hills Market' } },
      { type: 'plan', plan: goodPlan },
    ]);
    expect(planDay).toHaveBeenCalledWith(
      request,
      expect.any(Function),
      expect.any(AbortSignal),
    );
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

    expect(planDay).toHaveBeenCalledWith(
      request,
      expect.any(Function),
      expect.any(AbortSignal),
    );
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

  it.each([
    ['the planner fails', new AiError('The plan took too long.', 'upstream')],
    ['the API key is not set', new AiError('No key.', 'config')],
  ])('ends the stream with an error line when %s', async (_name, error) => {
    vi.mocked(planDay).mockRejectedValue(error);

    expect(await readLines(await post(request))).toEqual([{ type: 'error' }]);
  });

  it('never sends the raw error text to the browser', async () => {
    vi.mocked(planDay).mockRejectedValue(new Error('secret upstream detail'));

    const text = await (await post(request)).text();

    expect(text).not.toContain('secret');
  });
});
