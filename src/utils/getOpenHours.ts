import type { DayPlanStop, OpenHoursAnswer } from '../types/dayPlan.ts';
import { formatOpenPeriods } from './formatOpenPeriods.ts';
import { getDayWindows } from './getDayWindows.ts';
import { isOpenAt } from './isOpenAt.ts';

export const getOpenHours = (
  stop: DayPlanStop,
  weekday: string | null,
  minutes: number,
): OpenHoursAnswer => {
  const windows = getDayWindows(stop.hours ?? '', weekday ?? '');

  return {
    stop_id: stop.id,
    status: isOpenAt(windows, minutes),
    open_periods: formatOpenPeriods(windows),
  };
};
