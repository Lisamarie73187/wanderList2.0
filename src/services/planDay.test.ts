import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { badPlan, goodPlan, request, submit } from '../test/dayPlanFixtures.ts';
import { AiError } from './aiCategories.ts';
import { MAX_AGENT_TURNS, planDay } from './planDay.ts';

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
  });

  it('returns a valid plan after one call', async () => {
    create.mockResolvedValue(submit(goodPlan));

    expect(await planDay(request)).toEqual(goodPlan);
    expect(create).toHaveBeenCalledTimes(1);
  });

  it('sends the day prompt and both tools', async () => {
    create.mockResolvedValue(submit(goodPlan));

    await planDay(request);

    const sent = create.mock.calls[0][0];

    expect(sent.tools.map(({ name }: { name: string }) => name)).toEqual([
      'get_open_hours',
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

  it('throws a config error when the API key is missing', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', '');

    await expect(planDay(request)).rejects.toThrow(AiError);
    expect(create).not.toHaveBeenCalled();
  });
});
