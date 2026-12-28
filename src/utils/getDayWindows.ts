import { getOpenWindows } from './getOpenWindows.ts';
import { parseHours } from './parseHours.ts';
import type { TimeRange } from './parseTimeRange.ts';

export const getDayWindows = (
  hours: string,
  weekday: string,
): TimeRange[] | null => {
  const row = parseHours(hours).find(({ day }) => day === weekday);

  return row ? getOpenWindows(row.times) : null;
};
