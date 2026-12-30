import type {
  DayPlanCheck,
  DayPlanEntry,
  DayPlanStop,
} from '../types/dayPlan.ts';
import type { ExplorePlace } from '../types/explorePlace.ts';
import { isGroundedText } from './isGroundedText.ts';
import { parseHhmm } from './parseHhmm.ts';
import { parseSuggestions } from './parseSuggestions.ts';

const MIN_REASON_LENGTH = 8;
const MAX_REASON_LENGTH = 200;
const MAX_ECHOED_ID_LENGTH = 40;

const fail = (problem: string): DayPlanCheck => ({ isValid: false, problem });

const parseEntry = (value: unknown): DayPlanEntry | null => {
  if (typeof value !== 'object' || value === null) {
    return null;
  }

  const { id, time } = value as Record<string, unknown>;

  return typeof id === 'string' &&
    typeof time === 'string' &&
    parseHhmm(time) !== null
    ? { id, time }
    : null;
};

const findIdProblem = (
  orderIds: string[],
  stopIds: string[],
): string | null => {
  const seen = new Set<string>();

  for (const id of orderIds) {
    const shown = id.slice(0, MAX_ECHOED_ID_LENGTH);

    if (!stopIds.includes(id)) {
      return `"${shown}" is not one of the day's stops.`;
    }
    if (seen.has(id)) {
      return `"${shown}" appears more than once.`;
    }
    seen.add(id);
  }

  const missingId = stopIds.find((id) => !seen.has(id));

  return missingId ? `"${missingId}" is missing from the order.` : null;
};

const findTimeProblem = (entries: DayPlanEntry[]): string | null => {
  const outOfOrder = entries.find(
    (entry, index) => index > 0 && entry.time <= entries[index - 1].time,
  );

  return outOfOrder
    ? `The time ${outOfOrder.time} must be later than the stop before it.`
    : null;
};

const findFixedProblem = (
  orderIds: string[],
  stops: DayPlanStop[],
  fixedIds: string[],
): string | null => {
  const moved = stops.find(
    ({ id }, index) => fixedIds.includes(id) && orderIds[index] !== id,
  );

  return moved
    ? `"${moved.id}" is fixed and must stay at position ${stops.indexOf(moved) + 1}.`
    : null;
};

const getReasonFacts = (stops: DayPlanStop[]): (string | null)[] =>
  stops.flatMap(({ name, address, placeType, summary }) => [
    name,
    address,
    placeType,
    summary,
  ]);

export const parseDayPlan = (
  input: unknown,
  stops: DayPlanStop[],
  fixedIds: string[] = [],
  found: ReadonlyMap<string, ExplorePlace> = new Map(),
): DayPlanCheck => {
  if (typeof input !== 'object' || input === null) {
    return fail('The plan must be an object with "order" and "reason".');
  }

  const { order, reason, suggestions } = input as Record<string, unknown>;

  if (!Array.isArray(order) || typeof reason !== 'string') {
    return fail('The plan needs an "order" list and a "reason" sentence.');
  }

  const entries = order.map(parseEntry);

  if (!entries.every((entry) => entry !== null)) {
    return fail(
      'Every order entry needs an "id" and a "time" written as 24-hour HH:MM.',
    );
  }

  const problem =
    findIdProblem(
      entries.map(({ id }) => id),
      stops.map(({ id }) => id),
    ) ??
    findFixedProblem(
      entries.map(({ id }) => id),
      stops,
      fixedIds,
    ) ??
    findTimeProblem(entries);

  if (problem) {
    return fail(problem);
  }

  const trimmedReason = reason.trim();

  if (
    trimmedReason.length < MIN_REASON_LENGTH ||
    trimmedReason.length > MAX_REASON_LENGTH
  ) {
    return fail(
      `The reason must be ${MIN_REASON_LENGTH} to ${MAX_REASON_LENGTH} characters.`,
    );
  }

  if (
    !isGroundedText(
      trimmedReason,
      getReasonFacts(stops),
      stops.map(({ name }) => name),
    )
  ) {
    return fail(
      'The reason mentions something that was not given: ratings, hours, prices, awards, reviews, or a number that is not in the stop facts. Describe the order using only names, kinds of place and addresses.',
    );
  }

  const suggestionCheck = parseSuggestions(suggestions, stops, found);

  if (!suggestionCheck.isValid) {
    return fail(suggestionCheck.problem);
  }

  return {
    isValid: true,
    plan: {
      order: entries,
      reason: trimmedReason,
      suggestions: suggestionCheck.suggestions,
    },
  };
};
