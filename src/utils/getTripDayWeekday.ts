const MS_PER_DAY = 24 * 60 * 60 * 1000;

const WEEKDAY_FORMAT = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  timeZone: 'UTC',
});

export const getTripDayWeekday = (startDate: string, day: number): string => {
  if (!startDate) {
    return '';
  }

  const dayStart = new Date(startDate).getTime() + (day - 1) * MS_PER_DAY;

  return WEEKDAY_FORMAT.format(new Date(dayStart));
};
