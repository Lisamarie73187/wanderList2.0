const MINUTES_PER_HOUR = 60;
const CLOCK_DIGITS = 2;

export const formatHhmm = (minutes: number): string => {
  const hours = Math.floor(minutes / MINUTES_PER_HOUR);
  const rest = minutes % MINUTES_PER_HOUR;

  return [hours, rest]
    .map((part) => String(part).padStart(CLOCK_DIGITS, '0'))
    .join(':');
};
