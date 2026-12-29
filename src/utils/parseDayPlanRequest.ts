import type { DayPlanRequest, DayPlanStop } from '../types/dayPlan.ts';
import { WEEKDAYS } from './parseHours.ts';
import {
  MAX_TEXT_LENGTH,
  readOptionalText,
  readText,
} from './readRequestText.ts';

export const MIN_PLAN_STOPS = 2;
export const MAX_PLAN_STOPS = 12;
const MAX_SUMMARY_LENGTH = 400;
const MAX_HOURS_LENGTH = 1000;
const MAX_WEEKDAY_LENGTH = 20;
const MAX_LATITUDE = 90;
const MAX_LONGITUDE = 180;

const isCoordinate = (value: unknown, limit: number): value is number =>
  typeof value === 'number' &&
  Number.isFinite(value) &&
  Math.abs(value) <= limit;

const parseStop = (value: unknown): DayPlanStop | null => {
  if (typeof value !== 'object' || value === null) {
    return null;
  }

  const source = value as Record<string, unknown>;
  const id = readText(source, 'id');
  const name = readText(source, 'name');
  const address = readText(source, 'address');
  const placeType = readOptionalText(source, 'placeType', MAX_TEXT_LENGTH);
  const summary = readOptionalText(source, 'summary', MAX_SUMMARY_LENGTH);
  const hours = readOptionalText(source, 'hours', MAX_HOURS_LENGTH);
  const { lat, lng } = source;

  if (
    !id ||
    !name ||
    address === null ||
    placeType === false ||
    summary === false ||
    hours === false ||
    !isCoordinate(lat, MAX_LATITUDE) ||
    !isCoordinate(lng, MAX_LONGITUDE)
  ) {
    return null;
  }

  return { id, name, placeType, summary, hours, address, lat, lng };
};

export const parseDayPlanRequest = (body: unknown): DayPlanRequest | null => {
  if (typeof body !== 'object' || body === null) {
    return null;
  }

  const source = body as Record<string, unknown>;
  const weekday = readOptionalText(source, 'weekday', MAX_WEEKDAY_LENGTH);
  const rawStops = source.stops;

  if (
    weekday === false ||
    (weekday !== null && !WEEKDAYS.includes(weekday)) ||
    !Array.isArray(rawStops) ||
    rawStops.length < MIN_PLAN_STOPS ||
    rawStops.length > MAX_PLAN_STOPS
  ) {
    return null;
  }

  const stops = rawStops.map(parseStop);

  if (!stops.every((stop) => stop !== null)) {
    return null;
  }

  const hasUniqueIds = new Set(stops.map(({ id }) => id)).size === stops.length;

  return hasUniqueIds ? { weekday, stops } : null;
};
