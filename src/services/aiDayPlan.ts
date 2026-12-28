import Anthropic from '@anthropic-ai/sdk';
import { AiError } from './aiCategories.ts';

const MODEL = 'claude-haiku-5-5';
const MAX_TOKENS = 1000;
const REQUEST_TIMEOUT_MS = 15_000;
const MAX_RETRIES = 1;

export const callClaude = async (
  system: string,
  message: string,
): Promise<string> => {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new AiError('ANTHROPIC_API_KEY is not set.', 'config');
  }

  const client = new Anthropic({
    apiKey,
    timeout: REQUEST_TIMEOUT_MS,
    maxRetries: MAX_RETRIES,
  });
  const reply = await client.messages.create({
    model: MODEL,
    max_tokens: MAX_TOKENS,
    system,
    messages: [{ role: 'user', content: message }],
  });

  return reply.content
    .flatMap((block) => (block.type === 'text' ? [block.text] : []))
    .join('');
};
