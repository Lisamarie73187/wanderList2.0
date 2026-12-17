const MS_PER_DAY = 24 * 60 * 60 * 1000;
const DURATION_SEPARATOR = ' · ';

const DAY_UNITS: Record<'true' | 'false', string> = {
  true: 'day',
  false: 'days',
};

const NIGHT_UNITS: Record<'true' | 'false', string> = {
  true: 'night',
  false: 'nights',
};

const pluralize = (
  count: number,
  units: Record<'true' | 'false', string>,
): string => `${count} ${units[String(count === 1) as 'true' | 'false']}`;

export const formatTripDuration = (
  startDate: string,
  endDate: string,
): string => {
  if (!startDate || !endDate) {
    return '';
  }

  const nights = Math.round(
    (new Date(endDate).getTime() - new Date(startDate).getTime()) / MS_PER_DAY,
  );

  if (nights < 0) {
    return '';
  }
  if (nights === 0) {
    return pluralize(1, DAY_UNITS);
  }

  return [
    pluralize(nights + 1, DAY_UNITS),
    pluralize(nights, NIGHT_UNITS),
  ].join(DURATION_SEPARATOR);
};
