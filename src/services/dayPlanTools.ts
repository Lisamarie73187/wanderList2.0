import type Anthropic from '@anthropic-ai/sdk';

export const SUBMIT_PLAN_TOOL_NAME = 'submit_plan';
export const GET_OPEN_HOURS_TOOL_NAME = 'get_open_hours';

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
    },
    required: ['order', 'reason'],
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
