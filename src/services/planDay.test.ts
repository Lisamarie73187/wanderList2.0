import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { badPlan, goodPlan, request, submit } from '../test/dayPlanFixtures.ts';
import { AiError } from './aiCategories.ts';
import { MAX_AGENT_TURNS, MAX_RUN_MS, planDay } from './planDay.ts';

const { create } = vi.hoisted(() => ({ create: vi.fn() }));

vi.mock('@anthropic-ai/sdk', () => ({
  default: class {
    messages = { create };
  },
}));

describe('planDay', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-key');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.useRealTimers();
  });

  it('returns a valid plan after one call', async () => {
    create.mockResolvedValue(submit(goodPlan));

    expect(await planDay(request)).toEqual(goodPlan);
    expect(create).toHaveBeenCalledTimes(1);
  });

  it('sends the day prompt and every tool', async () => {
    create.mockResolvedValue(submit(goodPlan));

    await planDay(request);

    const sent = create.mock.calls[0][0];

    expect(sent.tools.map(({ name }: { name: string }) => name)).toEqual([
      'get_open_hours',
      'search_places',
      'submit_plan',
    ]);
    expect(sent.system).toMatch(/Never invent/);
    expect(sent.messages[0].content).toContain('Bar Hill Trail');
  });

  it('sends the problem back and returns the fixed plan', async () => {
    create
      .mockResolvedValueOnce(submit(badPlan, 't1'))
      .mockResolvedValueOnce(submit(goodPlan, 't2'));

    expect(await planDay(request)).toEqual(goodPlan);
    expect(create).toHaveBeenCalledTimes(2);

    const [, assistantTurn, toolResultTurn] = create.mock.calls[1][0].messages;

    expect(assistantTurn.role).toBe('assistant');
    expect(toolResultTurn).toEqual({
      role: 'user',
      content: [
        {
          type: 'tool_result',
          tool_use_id: 't1',
          content: '"b" is missing from the order.',
          is_error: true,
        },
      ],
    });
  });

  it('stops after the most turns allowed', async () => {
    create.mockResolvedValue(submit(badPlan));

    await expect(planDay(request)).rejects.toThrow(AiError);
    expect(create).toHaveBeenCalledTimes(MAX_AGENT_TURNS);
  });

  it('throws at once when Claude makes no tool call', async () => {
    create.mockResolvedValue({
      content: [{ type: 'text', text: 'I would start with the trail.' }],
      stop_reason: 'end_turn',
    });

    await expect(planDay(request)).rejects.toThrow(AiError);
    expect(create).toHaveBeenCalledTimes(1);
  });

  it('says so when the reply was cut off before it finished', async () => {
    create.mockResolvedValue({
      ...submit(goodPlan),
      stop_reason: 'max_tokens',
    });

    await expect(planDay(request)).rejects.toThrow(
      'Claude ran out of room before it finished.',
    );
    expect(create).toHaveBeenCalledTimes(1);
  });

  it('sends the plan turns with room for thinking and the tool call', async () => {
    create.mockResolvedValue(submit(goodPlan));

    await planDay(request);

    expect(create.mock.calls[0][0].max_tokens).toBe(4000);
  });

  it("gives every call to Claude the run's stop switch", async () => {
    create.mockResolvedValue(submit(goodPlan));

    await planDay(request);

    expect(create.mock.calls[0][1].signal).toBeInstanceOf(AbortSignal);
  });

  it('cancels the call and says it took too long when the time is up', async () => {
    vi.useFakeTimers();
    create.mockImplementation(
      (_body, options: { signal: AbortSignal }) =>
        new Promise((_resolve, reject) => {
          options.signal.addEventListener('abort', () =>
            reject(new Error('aborted')),
          );
        }),
    );

    const outcome = expect(planDay(request)).rejects.toThrow(
      'The plan took too long.',
    );

    await vi.advanceTimersByTimeAsync(MAX_RUN_MS);
    await outcome;
  });

  it('stops calling Claude when the browser goes away', async () => {
    const browser = new AbortController();

    create.mockImplementation(
      (_body, options: { signal: AbortSignal }) =>
        new Promise((_resolve, reject) => {
          options.signal.addEventListener('abort', () =>
            reject(new Error('aborted')),
          );
        }),
    );

    const outcome = expect(
      planDay(request, undefined, browser.signal),
    ).rejects.toThrow(AiError);

    browser.abort();
    await outcome;
    expect(create).toHaveBeenCalledTimes(1);
  });

  it('leaves no timer running after a plan is returned', async () => {
    vi.useFakeTimers();
    create.mockResolvedValue(submit(goodPlan));

    await planDay(request);

    expect(vi.getTimerCount()).toBe(0);
  });

  it('throws a config error when the API key is missing', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', '');

    await expect(planDay(request)).rejects.toThrow(AiError);
    expect(create).not.toHaveBeenCalled();
  });
});
