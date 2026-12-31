import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  callTool,
  goodPlan,
  reply,
  requestWithHours,
  submit,
} from '../test/dayPlanFixtures.ts';
import { MAX_CLOSED_REJECTIONS } from './dayPlanToolHandlers.ts';
import { planDay } from './planDay.ts';

const { create } = vi.hoisted(() => ({ create: vi.fn() }));

vi.mock('@anthropic-ai/sdk', () => ({
  default: class {
    messages = { create };
  },
}));

const closedPlan = {
  ...goodPlan,
  order: [
    { id: 'a', time: '09:00' },
    { id: 'b', time: '15:00' },
  ],
};

const lastToolResults = () => {
  const { messages } = create.mock.calls.at(-1)?.[0] ?? { messages: [] };

  return messages.at(-1).content;
};

describe('planDay with opening hours', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-key');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("sends the day's hours with the stops", async () => {
    create.mockResolvedValue(submit(goodPlan));

    await planDay(requestWithHours);

    expect(create.mock.calls[0][0].messages[0].content).toContain(
      '"openHours":"11:00-14:00"',
    );
  });

  it('sends back a plan that visits a closed stop', async () => {
    create
      .mockResolvedValueOnce(submit(closedPlan, 't1'))
      .mockResolvedValueOnce(submit(goodPlan, 't2'));

    expect(await planDay(requestWithHours)).toEqual(goodPlan);
    expect(lastToolResults()).toEqual([
      {
        type: 'tool_result',
        tool_use_id: 't1',
        content: '"b" is closed at 15:00. It is open 11:00-14:00.',
        is_error: true,
      },
    ]);
  });

  it('returns the plan when Claude cannot find a time that works', async () => {
    create.mockResolvedValue(submit(closedPlan));

    expect(await planDay(requestWithHours)).toEqual(closedPlan);
    expect(create).toHaveBeenCalledTimes(MAX_CLOSED_REJECTIONS + 1);
  });

  it('accepts a true opening time in the reason', async () => {
    const plan = {
      ...goodPlan,
      reason: 'The trail comes first because the market opens at 11:00 AM.',
    };

    create.mockResolvedValue(submit(plan));

    expect(await planDay(requestWithHours)).toEqual(plan);
    expect(create).toHaveBeenCalledTimes(1);
  });

  it('sends back a made-up opening time in the reason', async () => {
    create
      .mockResolvedValueOnce(
        submit({ ...goodPlan, reason: 'The market opens at 8:00 AM.' }, 't1'),
      )
      .mockResolvedValueOnce(submit(goodPlan, 't2'));

    expect(await planDay(requestWithHours)).toEqual(goodPlan);
    expect(lastToolResults()[0].content).toMatch(/was not given/);
  });
});

describe('planDay with unexpected tool calls', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-key');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('answers a tool that does not exist with an error', async () => {
    create
      .mockResolvedValueOnce(reply(callTool('book_table', {})))
      .mockResolvedValueOnce(submit(goodPlan, 't2'));

    await planDay(requestWithHours);

    expect(lastToolResults()[0]).toMatchObject({
      is_error: true,
      content: 'There is no tool called "book_table".',
    });
  });

  it('answers every call from one reply, in one message', async () => {
    create
      .mockResolvedValueOnce(
        reply(
          callTool('book_table', {}, 't1'),
          callTool('book_taxi', {}, 't2'),
        ),
      )
      .mockResolvedValueOnce(submit(goodPlan, 't3'));

    await planDay(requestWithHours);

    expect(
      lastToolResults().map(
        ({ tool_use_id }: { tool_use_id: string }) => tool_use_id,
      ),
    ).toEqual(['t1', 't2']);
  });

  it('returns the plan when it arrives with another call', async () => {
    create.mockResolvedValueOnce(
      reply(
        callTool('book_table', {}, 't1'),
        callTool('submit_plan', goodPlan, 't2'),
      ),
    );

    expect(await planDay(requestWithHours)).toEqual(goodPlan);
    expect(create).toHaveBeenCalledTimes(1);
  });
});
