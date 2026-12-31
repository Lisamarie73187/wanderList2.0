import type { DayPlanStop } from '../types/dayPlan.ts';
import { formatOpenPeriods } from './formatOpenPeriods.ts';
import { getDayWindows } from './getDayWindows.ts';

const UNKNOWN_HOURS = 'unknown';
const CLOSED_ALL_DAY = 'closed all day';
const OPEN_ALL_DAY = 'open all day';
const ALL_DAY_PERIOD = '00:00-24:00';
const PERIOD_SEPARATOR = ', ';

export const describeOpenHours = (
  { hours }: DayPlanStop,
  weekday: string | null,
): string => {
  const periods = formatOpenPeriods(getDayWindows(hours ?? '', weekday ?? ''));

  if (periods === null) {
    return UNKNOWN_HOURS;
  }

  if (periods.length === 0) {
    return CLOSED_ALL_DAY;
  }

  return periods.includes(ALL_DAY_PERIOD)
    ? OPEN_ALL_DAY
    : periods.join(PERIOD_SEPARATOR);
};
