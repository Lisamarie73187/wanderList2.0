import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AiError } from './aiCategories.ts';
import { callClaude } from './aiDayPlan.ts';

const { create } = vi.hoisted(() => ({ create: vi.fn() }));

vi.mock('@anthropic-ai/sdk', () => ({
  default: class {
    messages = { create };
  },
}));

describe('callClaude', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-key');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('sends the system text and the message and returns the reply text', async () => {
    create.mockResolvedValue({
      content: [{ type: 'text', text: 'Hello there.' }],
    });

    expect(await callClaude('Be brief.', 'Say hello.')).toBe('Hello there.');
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        model: 'claude-haiku-5-5',
        system: 'Be brief.',
        messages: [{ role: 'user', content: 'Say hello.' }],
      }),
    );
  });

  it('joins several text blocks and skips the other kinds', async () => {
    create.mockResolvedValue({
      content: [
        { type: 'text', text: 'One. ' },
        { type: 'thinking', thinking: 'ignored' },
        { type: 'text', text: 'Two.' },
      ],
    });

    expect(await callClaude('s', 'm')).toBe('One. Two.');
  });

  it('throws a config error when the API key is missing', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', '');

    await expect(callClaude('s', 'm')).rejects.toThrow(AiError);
    expect(create).not.toHaveBeenCalled();
  });

  it('lets an error from Claude pass through', async () => {
    create.mockRejectedValue(new Error('upstream failed'));

    await expect(callClaude('s', 'm')).rejects.toThrow('upstream failed');
  });
});
