import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { badPlan, goodPlan, request, submit } from '../test/dayPlanFixtures.ts';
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
      { kind: 'reading', subject: null },
      { kind: 'checking', subject: null },
    ]);
  });

  it('reports fixing after a plan is sent back', async () => {
    create
      .mockResolvedValueOnce(submit(badPlan, 't1'))
      .mockResolvedValueOnce(submit(goodPlan, 't2'));

    expect(await runWithSteps()).toEqual([
      { kind: 'reading', subject: null },
      { kind: 'checking', subject: null },
      { kind: 'fixing', subject: null },
      { kind: 'checking', subject: null },
    ]);
  });
});
