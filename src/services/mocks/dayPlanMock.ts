import type {
  DayPlan,
  DayPlanRequest,
  DayPlanStop,
  PlanStepListener,
  PlanSuggestion,
} from '../../types/dayPlan.ts';
import { formatHhmm } from '../../utils/formatHhmm.ts';

const STEP_DELAY_MS = 800;
const MOCK_SEARCH = 'lunch';
const FIRST_STOP_MINUTES = 9 * 60;
const MINUTES_BETWEEN_STOPS = 60;
const MOCK_OFFSET_DEGREES = 0.01;

interface MockSuggestion {
  id: string;
  name: string;
  placeType: string;
  rating: number;
  reviewCount: number;
  reason: string;
}

const MOCK_SUGGESTIONS: MockSuggestion[] = [
  {
    id: 'mock-lunch-1',
    name: 'Harvest Table Kitchen',
    placeType: 'Restaurant',
    rating: 4.7,
    reviewCount: 1240,
    reason:
      'Seasonal plates in a farmhouse setting, an easy stop after the morning.',
  },
  {
    id: 'mock-lunch-2',
    name: 'Market Street Deli',
    placeType: 'Sandwich shop',
    rating: 4.5,
    reviewCount: 610,
    reason: 'Quick sandwiches to take along before the afternoon stops.',
  },
];

const buildMockSuggestions = (after: DayPlanStop): PlanSuggestion[] =>
  MOCK_SUGGESTIONS.map(
    ({ id, name, placeType, rating, reviewCount, reason }) => ({
      place: {
        googlePlaceId: id,
        name,
        address: after.address,
        rating,
        reviewCount,
        website: null,
        primaryType: null,
        placeType,
        summary: null,
        lat: after.lat + MOCK_OFFSET_DEGREES,
        lng: after.lng + MOCK_OFFSET_DEGREES,
      },
      gap: `Lunch after ${after.name}`,
      afterStopId: after.id,
      reason,
    }),
  );

const wait = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const reverseMovableStops = (
  stops: DayPlanStop[],
  fixedIds: string[],
): DayPlanStop[] => {
  const movable = stops.filter(({ id }) => !fixedIds.includes(id)).toReversed();

  return stops.map((stop) =>
    fixedIds.includes(stop.id) ? stop : (movable.shift() ?? stop),
  );
};

export const getMockDayPlan = async (
  { stops, fixedIds }: DayPlanRequest,
  onStep: PlanStepListener = () => {},
): Promise<DayPlan> => {
  onStep({ kind: 'reading', subject: null });
  await wait(STEP_DELAY_MS);
  onStep({ kind: 'hours', subject: stops[0].name });
  await wait(STEP_DELAY_MS);
  onStep({ kind: 'searching', subject: MOCK_SEARCH });
  await wait(STEP_DELAY_MS);
  onStep({ kind: 'checking', subject: null });
  await wait(STEP_DELAY_MS);

  const reversed = reverseMovableStops(stops, fixedIds);
  const first = reversed[0];
  const last = reversed[reversed.length - 1];

  return {
    order: reversed.map(({ id }, index) => ({
      id,
      time: formatHhmm(FIRST_STOP_MINUTES + index * MINUTES_BETWEEN_STOPS),
    })),
    reason: `Starts at ${first.name} and ends at ${last.name}.`,
    suggestions: buildMockSuggestions(first),
  };
};
