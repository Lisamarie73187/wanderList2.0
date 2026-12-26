import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ReasonsRequest } from '../types/placeFacts.ts';
import { AiError } from './aiCategories.ts';
import { generatePlaceReasons } from './aiReasons.ts';

const { create } = vi.hoisted(() => ({ create: vi.fn() }));

vi.mock('@anthropic-ai/sdk', () => ({
  default: class {
    messages = { create };
  },
}));

const request: ReasonsRequest = {
  category: 'Coffee shops',
  places: [
    {
      id: 'a',
      name: 'Bean There',
      placeType: 'Coffee shop',
      summary: 'Local roaster with pastries.',
      address: '1 Main St, Davis',
    },
  ],
};

const replyWith = (text: string) => ({ content: [{ type: 'text', text }] });

describe('generatePlaceReasons', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-key');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('returns the reasons from the model reply', async () => {
    create.mockResolvedValue(
      replyWith(
        JSON.stringify([
          { id: 'a', reason: 'Local roaster with pastries in Davis.' },
        ]),
      ),
    );

    expect(await generatePlaceReasons(request)).toEqual([
      { id: 'a', reason: 'Local roaster with pastries in Davis.' },
    ]);
  });

  it('sends only the given facts and forbids invented details', async () => {
    create.mockResolvedValue(replyWith('[]'));

    await generatePlaceReasons(request);

    const args = create.mock.calls[0][0];

    expect(args.thinking).toEqual({ type: 'disabled' });
    expect(args.system).toContain('Never invent');
    expect(args.messages[0].content).toContain('Bean There');
    expect(args.messages[0].content).toContain('Coffee shops');
  });

  it('drops reasons that claim things it was not given', async () => {
    create.mockResolvedValue(
      replyWith(
        JSON.stringify([{ id: 'a', reason: 'Open late with cheap pastries.' }]),
      ),
    );

    expect(await generatePlaceReasons(request)).toEqual([]);
  });

  it('throws a config error when the key is missing', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', '');

    await expect(generatePlaceReasons(request)).rejects.toBeInstanceOf(AiError);
    expect(create).not.toHaveBeenCalled();
  });

  it('throws when the reply cannot be read', async () => {
    create.mockResolvedValue(replyWith('sorry'));

    await expect(generatePlaceReasons(request)).rejects.toThrow();
  });
});
