import { parseHhmm } from './parseHhmm.ts';

const MINUTES_PER_HOUR = 60;
const HOURS_PER_HALF_DAY = 12;
const NOON_MINUTES = HOURS_PER_HALF_DAY * MINUTES_PER_HOUR;

export const formatPlanTime = (time: string): string | null => {
  const minutes = parseHhmm(time);

  if (minutes === null) {
    return null;
  }

  const hour =
    Math.floor(minutes / MINUTES_PER_HOUR) % HOURS_PER_HALF_DAY ||
    HOURS_PER_HALF_DAY;
  const minute = minutes % MINUTES_PER_HOUR;
  const clock =
    minute === 0 ? `${hour}` : `${hour}:${String(minute).padStart(2, '0')}`;
  const period = minutes < NOON_MINUTES ? 'am' : 'pm';

  return `around ${clock} ${period}`;
};
