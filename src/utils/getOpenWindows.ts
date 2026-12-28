import { parseTimeRange, type TimeRange } from './parseTimeRange.ts';

const MINUTES_PER_DAY = 24 * 60;
const SHIFT_SEPARATOR_PATTERN = /\s*,\s*/;
const ALL_DAY: TimeRange = { start: 0, end: MINUTES_PER_DAY };
const FIXED_WINDOWS: Record<string, TimeRange[]> = {
  closed: [],
  'open 24 hours': [ALL_DAY],
};

const endAtMidnightIfOvernight = ({ start, end }: TimeRange): TimeRange => ({
  start,
  end: end > start ? end : MINUTES_PER_DAY,
});

export const getOpenWindows = (times: string): TimeRange[] | null => {
  const text = times.trim();
  const fixedKey = text.toLowerCase();

  if (Object.hasOwn(FIXED_WINDOWS, fixedKey)) {
    return FIXED_WINDOWS[fixedKey];
  }

  const ranges = text.split(SHIFT_SEPARATOR_PATTERN).map(parseTimeRange);

  return ranges.every((range) => range !== null)
    ? ranges.map(endAtMidnightIfOvernight)
    : null;
};
