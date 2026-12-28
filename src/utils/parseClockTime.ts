const CLOCK_TIME_PATTERN = /^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i;
const MINUTES_PER_HOUR = 60;
const HALF_DAY_MINUTES = 12 * MINUTES_PER_HOUR;
const MAX_HOUR = 12;
const MAX_MINUTE = 59;

export const parseClockTime = (text: string): number | null => {
  const match = CLOCK_TIME_PATTERN.exec(text.trim());

  if (!match) {
    return null;
  }

  const hour = Number(match[1]);
  const minute = Number(match[2] ?? 0);
  const isPm = match[3].toUpperCase() === 'PM';

  if (hour < 1 || hour > MAX_HOUR || minute > MAX_MINUTE) {
    return null;
  }

  const minutesIntoHalfDay = (hour % MAX_HOUR) * MINUTES_PER_HOUR + minute;

  return isPm ? minutesIntoHalfDay + HALF_DAY_MINUTES : minutesIntoHalfDay;
};
