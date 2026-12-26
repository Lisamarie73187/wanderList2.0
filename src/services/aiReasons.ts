import Anthropic from '@anthropic-ai/sdk';
import type { PlaceReason, ReasonsRequest } from '../types/placeFacts.ts';
import { parseReasons } from '../utils/parseReasons.ts';
import { AiError } from './aiCategories.ts';

const MODEL = 'claude-haiku-5-5';
const MAX_TOKENS = 1200;
const REQUEST_TIMEOUT_MS = 15_000;
const MAX_RETRIES = 1;
const MAX_WORDS = 15;
const SYSTEM_PROMPT =
  'You write short reasons a traveler might pick a place. You may only use the facts you are given: the place name, the kind of place it is, a short description from Google if there is one, its address, and what the traveler searched for. Never mention ratings or stars, because the traveler already sees them. Never state opening hours, prices, menu items, awards, history, what reviewers say, or anything else you were not given. Never invent details. If you cannot give a reason from the given facts, leave that place out. Reply with JSON only.';

const buildPrompt = ({ category, places }: ReasonsRequest): string =>
  [
    `The traveler searched for: ${category}.`,
    'Here are the places Google found, as JSON:',
    JSON.stringify(places),
    '',
    `For each place, write one line that says what the place is or offers, at most ${MAX_WORDS} words, using only the facts above. Build it from "placeType" and "summary", and mention the street or neighborhood from the address only if it helps. A null value means that fact is unknown, so do not guess it.`,
    'Return a JSON array of objects, each with "id" (copied exactly from the place) and "reason".',
  ].join('\n');

export const generatePlaceReasons = async (
  request: ReasonsRequest,
): Promise<PlaceReason[]> => {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new AiError('ANTHROPIC_API_KEY is not set.', 'config');
  }

  const client = new Anthropic({
    apiKey,
    timeout: REQUEST_TIMEOUT_MS,
    maxRetries: MAX_RETRIES,
  });
  const message = await client.messages.create({
    model: MODEL,
    max_tokens: MAX_TOKENS,
    thinking: { type: 'disabled' },
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: buildPrompt(request) }],
  });
  const text = message.content
    .flatMap((block) => (block.type === 'text' ? [block.text] : []))
    .join('');

  return parseReasons(text, request.places);
};
