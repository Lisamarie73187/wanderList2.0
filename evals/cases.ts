import type { DayPlanRequest, DayPlanStop } from '../src/types/dayPlan.ts';
import {
  antiqueShop,
  bakery,
  dinnerBistro,
  garden,
  hillVineyard,
  inn,
  lunchMarket,
  museum,
  riverPark,
  townCellar,
  trail,
} from './stops.ts';
import type { EvalCase } from './types.ts';

const WEEKDAY = 'Saturday';

const buildRequest = (
  stops: DayPlanStop[],
  fixedIds: string[] = [],
): DayPlanRequest => ({
  weekday: WEEKDAY,
  stops,
  fixedIds,
  knownPlaceIds: [],
});

export const evalCases: EvalCase[] = [
  {
    id: 'easy',
    description: 'Four stops already in a sensible order.',
    request: buildRequest([trail, lunchMarket, museum, dinnerBistro]),
    expectsMealSuggestion: false,
    expectsShorterRoute: false,
  },
  {
    id: 'zigzag',
    description: 'The current order drives back and forth across the valley.',
    request: buildRequest([riverPark, museum, lunchMarket, townCellar]),
    expectsMealSuggestion: false,
    expectsShorterRoute: true,
  },
  {
    id: 'tight-hours',
    description: 'The bakery is last but closes at 11 AM.',
    request: buildRequest([trail, lunchMarket, hillVineyard, bakery]),
    expectsMealSuggestion: false,
    expectsShorterRoute: false,
  },
  {
    id: 'fixed-hotel',
    description: 'The hotel is fixed as the last stop.',
    request: buildRequest([hillVineyard, trail, lunchMarket, inn], [inn.id]),
    expectsMealSuggestion: false,
    expectsShorterRoute: true,
  },
  {
    id: 'no-lunch',
    description: 'A hike and two wineries with nowhere to eat.',
    request: buildRequest([trail, hillVineyard, townCellar]),
    expectsMealSuggestion: true,
    expectsShorterRoute: false,
  },
  {
    id: 'unknown-hours',
    description: 'Two of the four stops have no opening hours.',
    request: buildRequest([garden, trail, lunchMarket, antiqueShop]),
    expectsMealSuggestion: false,
    expectsShorterRoute: false,
  },
];
