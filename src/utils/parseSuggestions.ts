import type {
  DayPlanStop,
  PlanSuggestion,
  SuggestionsCheck,
} from '../types/dayPlan.ts';
import type { ExplorePlace } from '../types/explorePlace.ts';
import { isGroundedText } from './isGroundedText.ts';

export const MAX_SUGGESTIONS = 6;
export const MAX_SUGGESTIONS_PER_GAP = 3;
const MIN_GAP_LENGTH = 3;
const MAX_GAP_LENGTH = 80;
const MIN_REASON_LENGTH = 8;
const MAX_REASON_LENGTH = 160;
const MAX_ECHOED_ID_LENGTH = 40;

type FoundPlaces = ReadonlyMap<string, ExplorePlace>;

interface RawSuggestion {
  placeId: string;
  gap: string;
  afterStopId: string;
  reason: string;
}

const fail = (problem: string): SuggestionsCheck => ({
  isValid: false,
  problem,
});

const readTrimmed = (value: unknown): string | null =>
  typeof value === 'string' ? value.trim() : null;

const parseOne = (value: unknown): RawSuggestion | null => {
  if (typeof value !== 'object' || value === null) {
    return null;
  }

  const source = value as Record<string, unknown>;
  const placeId = readTrimmed(source.place_id);
  const gap = readTrimmed(source.gap);
  const afterStopId = readTrimmed(source.after_stop_id);
  const reason = readTrimmed(source.reason);

  return placeId && gap && afterStopId && reason
    ? { placeId, gap, afterStopId, reason }
    : null;
};

const echo = (id: string): string => id.slice(0, MAX_ECHOED_ID_LENGTH);

const findPlaceProblem = (
  raw: RawSuggestion[],
  found: FoundPlaces,
): string | null => {
  const unknown = raw.find(({ placeId }) => !found.has(placeId));
  const ids = raw.map(({ placeId }) => placeId);

  if (unknown) {
    return `"${echo(unknown.placeId)}" did not come from search_places in this plan. Suggest only places from its results.`;
  }

  return new Set(ids).size === ids.length
    ? null
    : 'Each place may be suggested only once.';
};

const findStopProblem = (
  raw: RawSuggestion[],
  stops: DayPlanStop[],
): string | null => {
  const stray = raw.find(
    ({ afterStopId }) => !stops.some(({ id }) => id === afterStopId),
  );

  return stray
    ? `"${echo(stray.afterStopId)}" is not a stop id. "after_stop_id" must be the stop the gap comes after.`
    : null;
};

const findGapCountProblem = (raw: RawSuggestion[]): string | null => {
  const gaps = raw.map(({ gap }) => gap.toLowerCase());
  const isCrowded = gaps.some(
    (gap) =>
      gaps.filter((other) => other === gap).length > MAX_SUGGESTIONS_PER_GAP,
  );

  return isCrowded
    ? `Suggest at most ${MAX_SUGGESTIONS_PER_GAP} places for each gap.`
    : null;
};

const findLengthProblem = (raw: RawSuggestion[]): string | null =>
  raw.every(
    ({ gap, reason }) =>
      gap.length >= MIN_GAP_LENGTH &&
      gap.length <= MAX_GAP_LENGTH &&
      reason.length >= MIN_REASON_LENGTH &&
      reason.length <= MAX_REASON_LENGTH,
  )
    ? null
    : `Each gap must be ${MIN_GAP_LENGTH} to ${MAX_GAP_LENGTH} characters and each reason ${MIN_REASON_LENGTH} to ${MAX_REASON_LENGTH}.`;

const stopFacts = (stops: DayPlanStop[]): (string | null)[] =>
  stops.flatMap(({ name, placeType, summary, address }) => [
    name,
    placeType,
    summary,
    address,
  ]);

const isGroundedSuggestion = (
  { placeId, gap, reason }: RawSuggestion,
  stops: DayPlanStop[],
  found: FoundPlaces,
): boolean => {
  const place = found.get(placeId);
  const stopNames = stops.map(({ name }) => name);
  const placeFacts = place
    ? [place.name, place.placeType, place.summary, place.address]
    : [];
  const placeNames = place ? [place.name] : [];

  return (
    isGroundedText(gap, stopFacts(stops), stopNames) &&
    isGroundedText(
      reason,
      [...placeFacts, ...stopFacts(stops)],
      [...placeNames, ...stopNames],
    )
  );
};

const toSuggestion = (
  { placeId, gap, afterStopId, reason }: RawSuggestion,
  found: FoundPlaces,
): PlanSuggestion[] => {
  const place = found.get(placeId);

  return place ? [{ place, gap, afterStopId, reason }] : [];
};

export const parseSuggestions = (
  value: unknown,
  stops: DayPlanStop[],
  found: FoundPlaces,
): SuggestionsCheck => {
  if (value === undefined) {
    return { isValid: true, suggestions: [] };
  }
  if (!Array.isArray(value) || value.length > MAX_SUGGESTIONS) {
    return fail(`"suggestions" must be a list of at most ${MAX_SUGGESTIONS}.`);
  }

  const raw = value.map(parseOne);

  if (!raw.every((suggestion) => suggestion !== null)) {
    return fail(
      'Every suggestion needs a "place_id", "gap", "after_stop_id" and "reason".',
    );
  }

  const problem =
    findPlaceProblem(raw, found) ??
    findStopProblem(raw, stops) ??
    findGapCountProblem(raw) ??
    findLengthProblem(raw);

  if (problem) {
    return fail(problem);
  }

  if (
    !raw.every((suggestion) => isGroundedSuggestion(suggestion, stops, found))
  ) {
    return fail(
      'A gap or suggestion reason mentions something that was not given: ratings, hours, prices, awards, reviews, or a number that is not in the facts. Describe it using only names, kinds of place, summaries and addresses.',
    );
  }

  return {
    isValid: true,
    suggestions: raw.flatMap((suggestion) => toSuggestion(suggestion, found)),
  };
};
