const MS_PER_DAY = 24 * 60 * 60 * 1000;

const DAY_DATE_FORMAT = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

export const formatDayDate = (startDate: string, day: number): string => {
  if (!startDate) {
    return '';
  }

  const dayStart = new Date(startDate).getTime() + (day - 1) * MS_PER_DAY;

  return DAY_DATE_FORMAT.format(new Date(dayStart));
};
