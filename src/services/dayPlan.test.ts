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

const streamOf = (...chunks: string[]) =>
  new Response(
    new ReadableStream<Uint8Array>({
      start(controller) {
        const encoder = new TextEncoder();

        chunks.forEach((chunk) => controller.enqueue(encoder.encode(chunk)));
        controller.close();
      },
    }),
  );

const line = (event: unknown) => `${JSON.stringify(event)}\n`;

describe('fetchDayPlan', () => {
  it('posts the day to the plan route and returns the plan', async () => {
    vi.mocked(authorizedFetch).mockResolvedValue(
      streamOf(line({ type: 'plan', plan: goodPlan })),
    );

    const plan = await fetchDayPlan(request);
    const [url, init] = vi.mocked(authorizedFetch).mock.calls[0];

    expect(url).toBe('/api/suggestions/plan');
    expect(init?.method).toBe('POST');
    expect(init?.signal).toBeUndefined();
    expect(JSON.parse(String(init?.body))).toEqual(request);
    expect(plan).toEqual(goodPlan);
  });

  it('passes each step along as it arrives, even split across chunks', async () => {
    const onStep = vi.fn();
    const steps = line({
      type: 'step',
      step: { kind: 'hours', stopName: 'Red Hills Market' },
    });

    vi.mocked(authorizedFetch).mockResolvedValue(
      streamOf(
        line({ type: 'step', step: { kind: 'reading', stopName: null } }),
        steps.slice(0, 10),
        steps.slice(10),
        JSON.stringify({ type: 'plan', plan: goodPlan }),
      ),
    );

    expect(await fetchDayPlan(request, onStep)).toEqual(goodPlan);
    expect(onStep.mock.calls.map(([step]) => step)).toEqual([
      { kind: 'reading', stopName: null },
      { kind: 'hours', stopName: 'Red Hills Market' },
    ]);
  });

  it.each([
    ['an error line', () => streamOf(line({ type: 'error' }))],
    [
      'no plan line',
      () =>
        streamOf(
          line({ type: 'step', step: { kind: 'reading', stopName: null } }),
        ),
    ],
  ])(
    'throws an AI request error when the stream ends with %s',
    async (_name, respond) => {
      vi.mocked(authorizedFetch).mockResolvedValue(respond());

      await expect(fetchDayPlan(request)).rejects.toBeInstanceOf(
        AiRequestError,
      );
    },
  );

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
