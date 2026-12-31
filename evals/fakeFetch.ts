import type { DayPlanStop } from '../src/types/dayPlan.ts';

const CLAUDE_URL_START = 'https://api.anthropic.com/';
const GOOGLE_URL_START = 'https://places.googleapis.com/';
const FIRST_HOUR = 9;
const HOURS_BETWEEN_STOPS = 2;
const MESSAGES_PER_TURN = 2;
const FAKE_PLACE_ID = 'fake-cafe';
const FAKE_PLACE = {
  id: FAKE_PLACE_ID,
  displayName: { text: 'Fake Corner Cafe' },
  formattedAddress: 'Dundee, OR 97115',
  location: { latitude: 45.279, longitude: -123.011 },
  rating: 4.8,
  userRatingCount: 900,
  primaryType: 'cafe',
  primaryTypeDisplayName: { text: 'Cafe' },
};

interface ClaudeRequest {
  messages: { content: unknown }[];
}

const buildCall = (id: string, name: string, input: unknown) => ({
  type: 'tool_use',
  id,
  name,
  input,
});

const readStops = ({ messages }: ClaudeRequest): DayPlanStop[] =>
  JSON.parse(String(messages[0].content).split('\n').at(-1) ?? '[]');

const formatStartTime = (index: number): string =>
  `${String(FIRST_HOUR + index * HOURS_BETWEEN_STOPS).padStart(2, '0')}:00`;

const buildPlan = (stops: DayPlanStop[]) => ({
  order: stops.map(({ id }, index) => ({ id, time: formatStartTime(index) })),
  reason: 'Keeps the stops in the order they were given.',
  suggestions: [
    {
      place_id: FAKE_PLACE_ID,
      gap: 'Lunch nearby',
      after_stop_id: stops[0].id,
      reason: 'A cafe close to the first stop.',
    },
  ],
});

const buildIncompletePlan = (stops: DayPlanStop[]) => {
  const plan = buildPlan(stops);

  return { ...plan, order: plan.order.slice(0, -1) };
};

const buildCalls = (stops: DayPlanStop[], turn: number) => [
  buildCall('fake-search', 'search_places', { query: 'lunch' }),
  buildCall('fake-bad-plan', 'submit_plan', buildIncompletePlan(stops)),
  buildCall(`fake-plan-${turn}`, 'submit_plan', buildPlan(stops)),
];

const buildReply = (request: ClaudeRequest) => {
  const turn = (request.messages.length - 1) / MESSAGES_PER_TURN;
  const calls = buildCalls(readStops(request), turn);

  return {
    id: 'fake-message',
    type: 'message',
    role: 'assistant',
    model: 'fake-model',
    stop_reason: 'tool_use',
    usage: { input_tokens: 0, output_tokens: 0 },
    content: [calls[Math.min(turn, calls.length - 1)]],
  };
};

export const fakeFetch: typeof fetch = async (input, init) => {
  const url = input instanceof Request ? input.url : String(input);

  if (url.startsWith(GOOGLE_URL_START)) {
    return Response.json({ places: [FAKE_PLACE] });
  }

  if (url.startsWith(CLAUDE_URL_START)) {
    return Response.json(buildReply(JSON.parse(String(init?.body))));
  }

  throw new Error(`Fake mode blocked a request to ${new URL(url).host}.`);
};
