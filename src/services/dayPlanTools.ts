import type Anthropic from '@anthropic-ai/sdk';

export const SUBMIT_PLAN_TOOL_NAME = 'submit_plan';
export const GET_OPEN_HOURS_TOOL_NAME = 'get_open_hours';
export const SEARCH_PLACES_TOOL_NAME = 'search_places';

export const submitPlanTool: Anthropic.Tool = {
  name: SUBMIT_PLAN_TOOL_NAME,
  description:
    'Submit the final plan for the day. Call it once, when you are done. Include every stop exactly once, in the order to visit them.',
  strict: true,
  input_schema: {
    type: 'object',
    properties: {
      order: {
        type: 'array',
        description: 'Every stop once, in the order to visit them.',
        items: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              description: 'The id of the stop, copied exactly.',
            },
            time: {
              type: 'string',
              description:
                'Approximate start time as 24-hour HH:MM, for example 09:30 or 14:00.',
            },
          },
          required: ['id', 'time'],
          additionalProperties: false,
        },
      },
      reason: {
        type: 'string',
        description:
          'One short sentence on why this order works, using only the stop facts.',
      },
      suggestions: {
        type: 'array',
        description:
          "Places like the day's stops, and places that fill gaps such as meals, taken only from search_places results. Use an empty list only when no search found a good place.",
        items: {
          type: 'object',
          properties: {
            place_id: {
              type: 'string',
              description: 'The place_id from search_places, copied exactly.',
            },
            gap: {
              type: 'string',
              description:
                'A short group label shared by the places from the same search, for example "More wineries nearby" or "Lunch after Bar Hill Trail". No times or numbers.',
            },
            after_stop_id: {
              type: 'string',
              description: 'The id of the stop this place would come after.',
            },
            reason: {
              type: 'string',
              description:
                'One short sentence on why this place fits the gap, using only its name, kind, summary and address.',
            },
          },
          required: ['place_id', 'gap', 'after_stop_id', 'reason'],
          additionalProperties: false,
        },
      },
    },
    required: ['order', 'reason', 'suggestions'],
    additionalProperties: false,
  },
};

export const getOpenHoursTool: Anthropic.Tool = {
  name: GET_OPEN_HOURS_TOOL_NAME,
  description:
    'Check whether a stop is open at a time on the day being planned. Returns "open", "closed" or "unknown", and the stop\'s open periods for that day as HH:MM-HH:MM ranges. "unknown" means the hours are not known, so do not assume the stop is open or closed. Use this before placing a stop at a time.',
  strict: true,
  input_schema: {
    type: 'object',
    properties: {
      stop_id: {
        type: 'string',
        description: 'The id of the stop, copied exactly.',
      },
      time: {
        type: 'string',
        description:
          'The time to check as 24-hour HH:MM, for example 12:30 or 17:00.',
      },
    },
    required: ['stop_id', 'time'],
    additionalProperties: false,
  },
};

export const searchPlacesTool: Anthropic.Tool = {
  name: SEARCH_PLACES_TOOL_NAME,
  description:
    'Search Google for popular, highly rated places near the day\'s stops: more places like the day\'s stops, or places that fill a gap such as lunch, dinner or coffee. Returns up to 5 real places, each with a place_id, name, kind, rating, review_count, summary and address. Only places from these results may be suggested. Use a short phrase such as "wineries" or "lunch".',
  strict: true,
  input_schema: {
    type: 'object',
    properties: {
      query: {
        type: 'string',
        description:
          'A short search phrase for the kind of place, for example "lunch" or "coffee".',
      },
    },
    required: ['query'],
    additionalProperties: false,
  },
};
