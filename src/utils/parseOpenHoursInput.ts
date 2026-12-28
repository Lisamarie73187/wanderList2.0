import type { DayPlanStop, OpenHoursInputCheck } from '../types/dayPlan.ts';
import { parseHhmm } from './parseHhmm.ts';

const MAX_ECHOED_ID_LENGTH = 40;
const SHAPE_PROBLEM =
  'The input must be an object with a "stop_id" and a "time".';
const TIME_PROBLEM =
  'The time must be written as 24-hour HH:MM, for example 15:00.';

const fail = (problem: string): OpenHoursInputCheck => ({
  isValid: false,
  problem,
});

export const parseOpenHoursInput = (
  input: unknown,
  stops: DayPlanStop[],
): OpenHoursInputCheck => {
  if (typeof input !== 'object' || input === null) {
    return fail(SHAPE_PROBLEM);
  }

  const { stop_id: stopId, time } = input as Record<string, unknown>;

  if (typeof stopId !== 'string' || typeof time !== 'string') {
    return fail(SHAPE_PROBLEM);
  }

  const stop = stops.find(({ id }) => id === stopId);

  if (!stop) {
    return fail(
      `"${stopId.slice(0, MAX_ECHOED_ID_LENGTH)}" is not one of the day's stops.`,
    );
  }

  const minutes = parseHhmm(time);

  return minutes === null
    ? fail(TIME_PROBLEM)
    : { isValid: true, stop, minutes };
};
