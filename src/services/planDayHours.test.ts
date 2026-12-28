import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  callTool,
  goodPlan,
  reply,
  requestWithHours,
  submit,
} from '../test/dayPlanFixtures.ts';
import { planDay } from './planDay.ts';

const { create } = vi.hoisted(() => ({ create: vi.fn() }));

vi.mock('@anthropic-ai/sdk', () => ({
  default: class {
    messages = { create };
  },
}));

const lastToolResults = () => {
  const { messages } = create.mock.calls.at(-1)?.[0] ?? { messages: [] };

  return messages.at(-1).content;
};

describe('planDay with the hours tool', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-key');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('answers an hours question and carries on to the plan', async () => {
    create
      .mockResolvedValueOnce(
        reply(callTool('get_open_hours', { stop_id: 'b', time: '12:30' })),
      )
      .mockResolvedValueOnce(submit(goodPlan, 't2'));

    expect(await planDay(requestWithHours)).toEqual(goodPlan);
    expect(create).toHaveBeenCalledTimes(2);
    expect(lastToolResults()).toEqual([
      {
        type: 'tool_result',
        tool_use_id: 't1',
        content: JSON.stringify({
          stop_id: 'b',
          status: 'open',
          open_periods: ['11:00-14:00'],
        }),
        is_error: false,
      },
    ]);
  });

  it('says closed outside the open periods', async () => {
    create
      .mockResolvedValueOnce(
        reply(callTool('get_open_hours', { stop_id: 'b', time: '15:00' })),
      )
      .mockResolvedValueOnce(submit(goodPlan, 't2'));

    await planDay(requestWithHours);

    expect(JSON.parse(lastToolResults()[0].content).status).toBe('closed');
  });

  it('says unknown for a stop with no hours', async () => {
    create
      .mockResolvedValueOnce(
        reply(callTool('get_open_hours', { stop_id: 'a', time: '09:00' })),
      )
      .mockResolvedValueOnce(submit(goodPlan, 't2'));

    await planDay(requestWithHours);

    expect(JSON.parse(lastToolResults()[0].content)).toEqual({
      stop_id: 'a',
      status: 'unknown',
      open_periods: null,
    });
  });

  it('sends a bad hours question back as an error', async () => {
    create
      .mockResolvedValueOnce(
        reply(callTool('get_open_hours', { stop_id: 'zzz', time: '12:30' })),
      )
      .mockResolvedValueOnce(submit(goodPlan, 't2'));

    expect(await planDay(requestWithHours)).toEqual(goodPlan);
    expect(lastToolResults()).toEqual([
      {
        type: 'tool_result',
        tool_use_id: 't1',
        content: '"zzz" is not one of the day\'s stops.',
        is_error: true,
      },
    ]);
  });

  it('answers every call from one reply, in one message', async () => {
    create
      .mockResolvedValueOnce(
        reply(
          callTool('get_open_hours', { stop_id: 'a', time: '09:00' }, 't1'),
          callTool('get_open_hours', { stop_id: 'b', time: '12:30' }, 't2'),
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

  it('returns the plan when it arrives with an hours question', async () => {
    create.mockResolvedValueOnce(
      reply(
        callTool('get_open_hours', { stop_id: 'b', time: '12:30' }, 't1'),
        callTool('submit_plan', goodPlan, 't2'),
      ),
    );

    expect(await planDay(requestWithHours)).toEqual(goodPlan);
    expect(create).toHaveBeenCalledTimes(1);
  });
});
