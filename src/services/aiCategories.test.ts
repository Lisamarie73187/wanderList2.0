import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { AreaDescription } from '../types/mapArea.ts';
import { AiError, generateSuggestionCategories } from './aiCategories.ts';

const { create } = vi.hoisted(() => ({ create: vi.fn() }));

vi.mock('@anthropic-ai/sdk', () => ({
  default: class {
    messages = { create };
  },
}));

const area: AreaDescription = {
  name: 'San Diego, San Diego County, California, United States',
  center: { lat: 32.7157, lng: -117.1611 },
  widthMiles: 12,
  heightMiles: 8,
};

const replyWith = (text: string) => ({ content: [{ type: 'text', text }] });
const GOOD_REPLY = JSON.stringify([
  { label: 'Beaches', query: 'beaches' },
  { label: 'Tacos', query: 'taco shops' },
  { label: 'Museums', query: 'museums' },
  { label: 'Harbor Sights', query: 'harbor attractions' },
]);

describe('generateSuggestionCategories', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('ANTHROPIC_API_KEY', 'test-key');
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('returns the categories from the model reply', async () => {
    create.mockResolvedValue(replyWith(GOOD_REPLY));

    const result = await generateSuggestionCategories(area);

    expect(result.map((category) => category.label)).toEqual([
      'Beaches',
      'Tacos',
      'Museums',
      'Harbor Sights',
    ]);
  });

  it('describes the map area to the small model', async () => {
    create.mockResolvedValue(replyWith(GOOD_REPLY));

    await generateSuggestionCategories(area);

    const request = create.mock.calls[0][0];
    const prompt: string = request.messages[0].content;

    expect(request.model).toBe('claude-haiku-5-5');
    expect(prompt).toContain('San Diego, San Diego County');
    expect(prompt).toContain('about 12 by 8 miles');
    expect(prompt).toContain('latitude 32.716, longitude -117.161');
  });

  it('says so when the area has no name', async () => {
    create.mockResolvedValue(replyWith(GOOD_REPLY));

    await generateSuggestionCategories({ ...area, name: null });

    expect(create.mock.calls[0][0].messages[0].content).toContain(
      'an area with no place name',
    );
  });

  it('turns thinking off so the whole allowance goes to the answer', async () => {
    create.mockResolvedValue(replyWith(GOOD_REPLY));

    await generateSuggestionCategories(area);

    const request = create.mock.calls[0][0];

    expect(request.thinking).toEqual({ type: 'disabled' });
    expect(request.max_tokens).toBeGreaterThanOrEqual(800);
  });

  it('fails clearly when the key is missing', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', '');

    await expect(generateSuggestionCategories(area)).rejects.toMatchObject({
      kind: 'config',
    });
    await expect(generateSuggestionCategories(area)).rejects.toBeInstanceOf(
      AiError,
    );
    expect(create).not.toHaveBeenCalled();
  });

  it('throws when the reply cannot be read', async () => {
    create.mockResolvedValue(replyWith('Sorry, I cannot do that.'));

    await expect(generateSuggestionCategories(area)).rejects.toThrow();
  });

  it('fails cleanly when the model returns no text', async () => {
    create.mockResolvedValue({
      content: [{ type: 'thinking', thinking: '...' }],
    });

    await expect(generateSuggestionCategories(area)).rejects.toThrow(
      'could not be read',
    );
  });

  it('passes the model’s own errors up', async () => {
    create.mockRejectedValue(new Error('overloaded'));

    await expect(generateSuggestionCategories(area)).rejects.toThrow(
      'overloaded',
    );
  });
});
