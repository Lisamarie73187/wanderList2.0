import type { DriveLeg } from '../types/driveLeg.ts';

const CACHE_KEY_PREFIX = 'drive-legs:';

const isDriveLeg = (value: unknown): value is DriveLeg =>
  typeof value === 'object' &&
  value !== null &&
  'distanceMeters' in value &&
  typeof value.distanceMeters === 'number' &&
  'durationSeconds' in value &&
  typeof value.durationSeconds === 'number';

export const readCachedDriveLegs = (key: string): DriveLeg[] | null => {
  try {
    const stored = localStorage.getItem(`${CACHE_KEY_PREFIX}${key}`);

    if (stored === null) {
      return null;
    }

    const parsed: unknown = JSON.parse(stored);

    return Array.isArray(parsed) && parsed.every(isDriveLeg) ? parsed : null;
  } catch {
    return null;
  }
};

export const writeCachedDriveLegs = (
  key: string,
  legs: DriveLeg[],
): boolean => {
  try {
    localStorage.setItem(`${CACHE_KEY_PREFIX}${key}`, JSON.stringify(legs));

    return true;
  } catch {
    return false;
  }
};
