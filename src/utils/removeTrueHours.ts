import { parseClockTime } from './parseClockTime.ts';
import { parseHhmm } from './parseHhmm.ts';
import type { TimeRange } from './parseTimeRange.ts';

const HOURS_WORDS_PATTERN = /\b(open|opens|closed|closes|hours)\b/gi;
const TIME_PATTERN = /\b\d{1,2}(?::\d{2})?(?:\s*[ap]\.?m\b\.?)?/gi;
const MERIDIEM_PATTERN = /m$/i;
const MINUTES_PER_HOUR = 60;
const HALF_DAY_MINUTES = 12 * MINUTES_PER_HOUR;
const DAY_MINUTES = 2 * HALF_DAY_MINUTES;
const HHMM_LENGTH = 5;

const readPossibleMinutes = (text: string): number[] => {
  const time = text.replaceAll('.', '').trim();

  if (MERIDIEM_PATTERN.test(time)) {
    const minutes = parseClockTime(time);

    return minutes === null ? [] : [minutes];
  }

  const minutes = parseHhmm(time.padStart(HHMM_LENGTH, '0'));

  if (minutes === null) {
    return [];
  }

  return minutes >= MINUTES_PER_HOUR && minutes < HALF_DAY_MINUTES
    ? [minutes, minutes + HALF_DAY_MINUTES]
    : [minutes];
};

export const removeTrueHours = (text: string, windows: TimeRange[]): string => {
  if (windows.length === 0) {
    return text;
  }

  const trueTimes = new Set(
    windows.flatMap(({ start, end }) => [
      start % DAY_MINUTES,
      end % DAY_MINUTES,
    ]),
  );

  return text
    .replace(TIME_PATTERN, (time) =>
      readPossibleMinutes(time).some((minutes) => trueTimes.has(minutes))
        ? ' '
        : time,
    )
    .replace(HOURS_WORDS_PATTERN, ' ');
};
