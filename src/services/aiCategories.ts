import Anthropic from '@anthropic-ai/sdk';
import type { AreaDescription } from '../types/mapArea.ts';
import type { SuggestionCategory } from '../types/suggestionCategory.ts';
import { parseSuggestionCategories } from '../utils/parseSuggestionCategories.ts';

const MODEL = 'claude-haiku-5-5';
const MAX_TOKENS = 800;
const REQUEST_TIMEOUT_MS = 15_000;
const MAX_RETRIES = 1;
const UNNAMED_AREA = 'an area with no place name';
const COORDINATE_DECIMALS = 3;
const SYSTEM_PROMPT =
  'You help travelers plan trips. You decide which kinds of things a traveler would want to do in the part of the map they are looking at. Reply with JSON only.';

type AiErrorKind = 'config' | 'upstream';

export class AiError extends Error {
  kind: AiErrorKind;

  constructor(message: string, kind: AiErrorKind) {
    super(message);
    this.kind = kind;
  }
}

const buildPrompt = ({
  name,
  center,
  widthMiles,
  heightMiles,
}: AreaDescription): string =>
  [
    `A traveler is looking at this part of a map: ${name ?? UNNAMED_AREA}.`,
    `The view is about ${widthMiles} by ${heightMiles} miles, centered at latitude ${center.lat.toFixed(COORDINATE_DECIMALS)}, longitude ${center.lng.toFixed(COORDINATE_DECIMALS)}.`,
    '',
    'Suggest 4 categories of things to do in this area. Pick categories that fit what is there. For example, a national park suits camping, hikes, wildlife and sightseeing, while a city suits hotels, restaurants and places to see. Prefer a specific category over a generic one when it fits.',
    '',
    'Return a JSON array of 4 objects, each with:',
    '- "label": a short friendly name, 2 to 4 words',
    '- "query": a Google Places text search that finds that kind of place, 2 to 8 words',
  ].join('\n');

export const generateSuggestionCategories = async (
  area: AreaDescription,
): Promise<SuggestionCategory[]> => {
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
    messages: [{ role: 'user', content: buildPrompt(area) }],
  });
  const text = message.content
    .flatMap((block) => (block.type === 'text' ? [block.text] : []))
    .join('');

  return parseSuggestionCategories(text);
};
