import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  badPlan,
  callTool,
  goodPlan,
  reply,
  request,
  submit,
} from '../test/dayPlanFixtures.ts';
import { planDay } from './planDay.ts';

const { create } = vi.hoisted(() => ({ create: vi.fn() }));

vi.mock('@anthropic-ai/sdk', () => ({
  default: class {
    messages = { create };
  },
}));

const runWithSteps = async () => {
  const onStep = vi.fn();

  await planDay(request, onStep);

  return onStep.mock.calls.map(([step]) => step);
};

describe('planDay progress steps', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-key');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('reports reading, then checking the plan', async () => {
    create.mockResolvedValue(submit(goodPlan));

    expect(await runWithSteps()).toEqual([
      { kind: 'reading', stopName: null },
      { kind: 'checking', stopName: null },
    ]);
  });

  it('names the stop whose hours Claude checks', async () => {
    create
      .mockResolvedValueOnce(
        reply(callTool('get_open_hours', { stop_id: 'b', time: '12:30' })),
      )
      .mockResolvedValueOnce(submit(goodPlan, 't2'));

    expect(await runWithSteps()).toEqual([
      { kind: 'reading', stopName: null },
      { kind: 'hours', stopName: 'Red Hills Market' },
      { kind: 'checking', stopName: null },
    ]);
  });

  it('reports fixing after a plan is sent back', async () => {
    create
      .mockResolvedValueOnce(submit(badPlan, 't1'))
      .mockResolvedValueOnce(submit(goodPlan, 't2'));

    expect(await runWithSteps()).toEqual([
      { kind: 'reading', stopName: null },
      { kind: 'checking', stopName: null },
      { kind: 'fixing', stopName: null },
      { kind: 'checking', stopName: null },
    ]);
  });
});
