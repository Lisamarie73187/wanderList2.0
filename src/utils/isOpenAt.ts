import type { OpenStatus } from '../types/openStatus.ts';
import type { TimeRange } from './parseTimeRange.ts';

export const isOpenAt = (
  windows: TimeRange[] | null,
  minutes: number,
): OpenStatus => {
  if (windows === null) {
    return 'unknown';
  }

  const isOpen = windows.some(
    ({ start, end }) => minutes >= start && minutes < end,
  );

  return isOpen ? 'open' : 'closed';
};
