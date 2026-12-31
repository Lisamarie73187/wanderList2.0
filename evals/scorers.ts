import type {
  DayPlan,
  DayPlanRequest,
  DayPlanStop,
  PlanStep,
} from '../src/types/dayPlan.ts';
import type { ExplorePlace } from '../src/types/explorePlace.ts';
import { getOpenHours } from '../src/utils/getOpenHours.ts';
import { getPlaceCategory } from '../src/utils/getPlaceCategory.ts';
import { parseHhmm } from '../src/utils/parseHhmm.ts';
import { getRouteMiles } from './getRouteMiles.ts';
import type { EvalCase, EvalResult, Score } from './types.ts';

const SAME_DISTANCE_MILES = 0.05;
const EXTRA_MEAL_TYPES = [
  'cafe',
  'deli',
  'diner',
  'bistro',
  'bar_and_grill',
  'gastropub',
  'pub',
  'food_court',
];
const NO_PLAN: Score = { outcome: 'not-scored', detail: 'No plan' };

interface PlannedStop {
  stop: DayPlanStop;
  time: string;
}

const pass = (detail: string): Score => ({ outcome: 'pass', detail });
const fail = (detail: string): Score => ({ outcome: 'fail', detail });
const skip = (detail: string): Score => ({ outcome: 'not-scored', detail });

const getPlannedStops = (
  { stops }: DayPlanRequest,
  { order }: DayPlan,
): PlannedStop[] =>
  order.flatMap(({ id, time }) => {
    const stop = stops.find((candidate) => candidate.id === id);

    return stop ? [{ stop, time }] : [];
  });

export const scoreOpen = (request: DayPlanRequest, plan: DayPlan): Score => {
  const checks = getPlannedStops(request, plan).map(({ stop, time }) => {
    const minutes = parseHhmm(time);

    return {
      label: `${stop.name} at ${time}`,
      status:
        minutes === null
          ? 'unknown'
          : getOpenHours(stop, request.weekday, minutes).status,
    };
  });
  const closed = checks.filter(({ status }) => status === 'closed');
  const known = checks.filter(({ status }) => status !== 'unknown');

  if (closed.length > 0) {
    return fail(`Closed: ${closed.map(({ label }) => label).join(', ')}`);
  }

  return known.length > 0
    ? pass(`${known.length} of ${checks.length} stops checked`)
    : skip('No stop has known hours');
};

export const scoreDistance = (
  { request, expectsShorterRoute }: EvalCase,
  plan: DayPlan,
): Score => {
  const before = getRouteMiles(request.stops);
  const after = getRouteMiles(
    getPlannedStops(request, plan).map(({ stop }) => stop),
  );
  const detail = `${before.toFixed(1)} to ${after.toFixed(1)} miles`;
  const isGoodRoute = expectsShorterRoute
    ? after < before - SAME_DISTANCE_MILES
    : after <= before + SAME_DISTANCE_MILES;

  return isGoodRoute ? pass(detail) : fail(detail);
};

const servesMeals = ({ primaryType }: ExplorePlace): boolean =>
  getPlaceCategory(primaryType) === 'restaurants' ||
  (primaryType !== null && EXTRA_MEAL_TYPES.includes(primaryType));

export const scoreMeals = (
  { expectsMealSuggestion }: EvalCase,
  { suggestions }: DayPlan,
): Score => {
  if (!expectsMealSuggestion) {
    return skip('This day already has a meal stop');
  }

  const meals = suggestions.filter(({ place }) => servesMeals(place));

  return meals.length > 0
    ? pass(meals.map(({ place }) => place.name).join(', '))
    : fail('No place to eat was suggested');
};

export const countRetries = (steps: PlanStep[]): number =>
  steps.filter(({ kind }) => kind === 'fixing').length;

export const scoreRun = (
  evalCase: EvalCase,
  plan: DayPlan | null,
  steps: PlanStep[],
): EvalResult => ({
  scores: {
    finished: plan ? pass('Plan returned') : fail('No plan returned'),
    open: plan ? scoreOpen(evalCase.request, plan) : NO_PLAN,
    distance: plan ? scoreDistance(evalCase, plan) : NO_PLAN,
    meals: plan ? scoreMeals(evalCase, plan) : NO_PLAN,
  },
  retries: countRetries(steps),
});
