export interface HoursRow {
  day: string;
  times: string;
}

const HOURS_SEPARATOR_PATTERN = /\s*\|\s*|\n/;
const HOURS_LINE_PATTERN = /^([A-Za-z]+):\s*(.+)$/;
export const WEEKDAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export const parseHours = (hours: string): HoursRow[] => {
  const rows = hours
    .split(HOURS_SEPARATOR_PATTERN)
    .map((line) => HOURS_LINE_PATTERN.exec(line.trim()))
    .flatMap((match) => (match ? [{ day: match[1], times: match[2] }] : []));

  const isWeekly =
    rows.length > 0 && rows.every(({ day }) => WEEKDAYS.includes(day));
  return isWeekly ? rows : [];
};
