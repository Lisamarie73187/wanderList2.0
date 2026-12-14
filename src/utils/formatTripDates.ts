// UTC keeps a YYYY-MM-DD date from shifting a day in western time zones.
const DATE_FORMAT = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

const formatDate = (date: string): string =>
  date ? DATE_FORMAT.format(new Date(date)) : '';

export const formatTripDates = (startDate: string, endDate: string): string => {
  const start = formatDate(startDate);
  const end = formatDate(endDate);

  if (start && end) {
    return `${start} – ${end}`;
  }
  if (start) {
    return `From ${start}`;
  }

  return end ? `Until ${end}` : 'No dates yet';
};
