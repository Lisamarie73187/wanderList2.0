import type { TimeRange } from './parseTimeRange.ts';

export type OpenStatus = 'open' | 'closed' | 'unknown';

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
