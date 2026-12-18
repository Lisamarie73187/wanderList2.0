import { useState } from 'react';
import { parseHours } from '../../../../utils/parseHours.ts';
import type { HoursRow } from '../../../../utils/parseHours.ts';

const SUMMARY_FALLBACK = 'Hours';

interface PlaceHoursView {
  rows: HoursRow[];
  highlightedDay: string;
  summary: string;
}

export const usePlaceHours = (
  hours: string,
  weekday: string,
): PlaceHoursView => {
  const [today] = useState(() =>
    new Date().toLocaleDateString('en-US', { weekday: 'long' }),
  );
  const highlightedDay = weekday || today;
  const rows = parseHours(hours);
  const highlightedRow = rows.find(({ day }) => day === highlightedDay);

  return {
    rows,
    highlightedDay,
    summary: highlightedRow?.times ?? SUMMARY_FALLBACK,
  };
};
