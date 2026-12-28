import { formatHhmm } from './formatHhmm.ts';
import type { TimeRange } from './parseTimeRange.ts';

export const formatOpenPeriods = (
  windows: TimeRange[] | null,
): string[] | null =>
  windows === null
    ? null
    : windows.map(
        ({ start, end }) => `${formatHhmm(start)}-${formatHhmm(end)}`,
      );
