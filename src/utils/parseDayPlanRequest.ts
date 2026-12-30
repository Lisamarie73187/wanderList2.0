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
export const MAX_KNOWN_PLACES = 500;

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

const parseFixedIds = (value: unknown, stopIds: string[]): string[] | null => {
  if (value === undefined) {
    return [];
  }

  if (
    !Array.isArray(value) ||
    !value.every((id) => typeof id === 'string' && stopIds.includes(id)) ||
    new Set(value).size !== value.length
  ) {
    return null;
  }

  return value;
};

const parseKnownPlaceIds = (value: unknown): string[] | null => {
  if (value === undefined) {
    return [];
  }

  return Array.isArray(value) &&
    value.length <= MAX_KNOWN_PLACES &&
    value.every(
      (id) =>
        typeof id === 'string' && id.length > 0 && id.length <= MAX_TEXT_LENGTH,
    )
    ? value
    : null;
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

  const stopIds = stops.map(({ id }) => id);
  const hasUniqueIds = new Set(stopIds).size === stops.length;
  const fixedIds = parseFixedIds(source.fixedIds, stopIds);
  const knownPlaceIds = parseKnownPlaceIds(source.knownPlaceIds);

  return hasUniqueIds && fixedIds && knownPlaceIds
    ? { weekday, stops, fixedIds, knownPlaceIds }
    : null;
};
