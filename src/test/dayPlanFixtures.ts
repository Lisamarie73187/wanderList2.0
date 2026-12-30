import type { DayPlanRequest, DayPlanStop } from '../types/dayPlan.ts';

export const buildStop = (
  id: string,
  name: string,
  hours: string | null = null,
): DayPlanStop => ({
  id,
  name,
  placeType: null,
  summary: null,
  hours,
  address: '1 Main St',
  lat: 45.3,
  lng: -123,
});

export const request: DayPlanRequest = {
  weekday: 'Tuesday',
  stops: [buildStop('a', 'Bar Hill Trail'), buildStop('b', 'Red Hills Market')],
  fixedIds: [],
  knownPlaceIds: [],
};

export const requestWithHours: DayPlanRequest = {
  weekday: 'Tuesday',
  stops: [
    buildStop('a', 'Bar Hill Trail'),
    buildStop('b', 'Red Hills Market', 'Tuesday: 11:00 AM – 2:00 PM'),
  ],
  fixedIds: [],
  knownPlaceIds: [],
};

export const goodPlan = {
  order: [
    { id: 'a', time: '09:00' },
    { id: 'b', time: '12:30' },
  ],
  reason: 'Starts with the trail, then lunch at the market.',
  suggestions: [],
};

export const badPlan = { ...goodPlan, order: [goodPlan.order[0]] };

export const callTool = (name: string, input: unknown, id = 't1') => ({
  type: 'tool_use',
  id,
  name,
  input,
});

export const reply = (...calls: unknown[]) => ({
  content: calls,
  stop_reason: 'tool_use',
});

export const submit = (input: unknown, id = 't1') =>
  reply(callTool('submit_plan', input, id));
