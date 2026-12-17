import type { DriveLeg } from '../types/driveLeg.ts';

const METERS_PER_MILE = 1609.344;
const SECONDS_PER_MINUTE = 60;
const MINUTES_PER_HOUR = 60;
const LEG_SEPARATOR = ' · ';

const formatDuration = (seconds: number): string => {
  const totalMinutes = Math.max(1, Math.round(seconds / SECONDS_PER_MINUTE));
  const hours = Math.floor(totalMinutes / MINUTES_PER_HOUR);
  const minutes = totalMinutes % MINUTES_PER_HOUR;

  return [hours && `${hours} h`, (minutes || !hours) && `${minutes} min`]
    .filter(Boolean)
    .join(' ');
};

export const formatDriveLeg = ({
  distanceMeters,
  durationSeconds,
}: DriveLeg): string =>
  [
    formatDuration(durationSeconds),
    `${(distanceMeters / METERS_PER_MILE).toFixed(1)} mi`,
  ].join(LEG_SEPARATOR);
