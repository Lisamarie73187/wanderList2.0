import { describe, expect, it } from 'vitest';
import type { DayPlanStop } from '../types/dayPlan.ts';
import { getOpenHours } from './getOpenHours.ts';

const HOURS =
  'Monday: 11:00 AM – 2:00 PM, 5:00 – 9:00 PM | Tuesday: Closed | Wednesday: Open 24 hours | Thursday: Hours vary';
const AT_NOON = 720;
const AT_THREE = 900;
const AT_SIX = 1080;

const buildStop = (hours: string | null): DayPlanStop => ({
  id: 'b',
  name: 'Red Hills Market',
  placeType: null,
  summary: null,
  hours,
  address: '2 Main St',
  lat: 45.3,
  lng: -123,
});

describe('getOpenHours', () => {
  it("says open inside a shift and lists the day's periods", () => {
    expect(getOpenHours(buildStop(HOURS), 'Monday', AT_NOON)).toEqual({
      stop_id: 'b',
      status: 'open',
      open_periods: ['11:00-14:00', '17:00-21:00'],
    });
  });

  it('says closed between shifts', () => {
    expect(getOpenHours(buildStop(HOURS), 'Monday', AT_THREE).status).toBe(
      'closed',
    );
  });

  it('says open again in the second shift', () => {
    expect(getOpenHours(buildStop(HOURS), 'Monday', AT_SIX).status).toBe(
      'open',
    );
  });

  it('says closed all day with no open periods', () => {
    expect(getOpenHours(buildStop(HOURS), 'Tuesday', AT_NOON)).toEqual({
      stop_id: 'b',
      status: 'closed',
      open_periods: [],
    });
  });

  it('says open all day for open 24 hours', () => {
    expect(getOpenHours(buildStop(HOURS), 'Wednesday', AT_THREE)).toEqual({
      stop_id: 'b',
      status: 'open',
      open_periods: ['00:00-24:00'],
    });
  });

  it.each([
    ['hours that cannot be read', buildStop(HOURS), 'Thursday'],
    ['a weekday with no line', buildStop(HOURS), 'Saturday'],
    ['no weekday', buildStop(HOURS), null],
    ['no hours at all', buildStop(null), 'Monday'],
    ['hours that are not a weekly schedule', buildStop('Open daily'), 'Monday'],
  ])('says unknown for %s', (_name, stop, weekday) => {
    expect(getOpenHours(stop, weekday, AT_NOON)).toEqual({
      stop_id: 'b',
      status: 'unknown',
      open_periods: null,
    });
  });
});
