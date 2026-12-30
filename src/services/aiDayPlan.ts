import Anthropic from '@anthropic-ai/sdk';
import { AiError } from './aiCategories.ts';
import {
  getOpenHoursTool,
  searchPlacesTool,
  submitPlanTool,
} from './dayPlanTools.ts';

const MODEL = 'claude-haiku-5-5';
const MAX_TOKENS = 1000;
const PLAN_TURN_MAX_TOKENS = 4000;
const REQUEST_TIMEOUT_MS = 15_000;
const MAX_RETRIES = 1;

const createClient = (): Anthropic => {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new AiError('ANTHROPIC_API_KEY is not set.', 'config');
  }

  return new Anthropic({
    apiKey,
    timeout: REQUEST_TIMEOUT_MS,
    maxRetries: MAX_RETRIES,
  });
};

export const callClaude = async (
  system: string,
  message: string,
): Promise<string> => {
  const reply = await createClient().messages.create({
    model: MODEL,
    max_tokens: MAX_TOKENS,
    system,
    messages: [{ role: 'user', content: message }],
  });

  return reply.content
    .flatMap((block) => (block.type === 'text' ? [block.text] : []))
    .join('');
};

export const sendPlanTurn = (
  system: string,
  messages: Anthropic.MessageParam[],
  signal: AbortSignal,
): Promise<Anthropic.Message> =>
  createClient().messages.create(
    {
      model: MODEL,
      max_tokens: PLAN_TURN_MAX_TOKENS,
      system,
      tools: [getOpenHoursTool, searchPlacesTool, submitPlanTool],
      messages,
    },
    { signal },
  );
