import { describe, expect, it } from 'vitest';
import type { DayPlanStop } from '../types/dayPlan.ts';
import { parseOpenHoursInput } from './parseOpenHoursInput.ts';

const buildStop = (id: string): DayPlanStop => ({
  id,
  name: `Place ${id}`,
  placeType: null,
  summary: null,
  hours: null,
  address: '1 Main St',
  lat: 45.3,
  lng: -123,
});
const stops = [buildStop('a'), buildStop('b')];

const problemOf = (input: unknown) => {
  const check = parseOpenHoursInput(input, stops);

  return check.isValid ? null : check.problem;
};

describe('parseOpenHoursInput', () => {
  it('finds the stop and turns the time into minutes', () => {
    expect(parseOpenHoursInput({ stop_id: 'b', time: '15:00' }, stops)).toEqual(
      {
        isValid: true,
        stop: stops[1],
        minutes: 900,
      },
    );
  });

  it('ignores fields it does not know about', () => {
    expect(
      parseOpenHoursInput({ stop_id: 'a', time: '09:30', note: 'x' }, stops)
        .isValid,
    ).toBe(true);
  });

  it.each([
    null,
    'text',
    5,
    [],
    {},
    { stop_id: 'a' },
    { time: '09:00' },
    { stop_id: 1, time: '09:00' },
    { stop_id: 'a', time: 900 },
  ])('asks for a stop_id and a time when the input is %j', (input) => {
    expect(problemOf(input)).toBe(
      'The input must be an object with a "stop_id" and a "time".',
    );
  });

  it("says when the stop is not one of the day's stops", () => {
    expect(problemOf({ stop_id: 'zzz', time: '09:00' })).toBe(
      '"zzz" is not one of the day\'s stops.',
    );
  });

  it('cuts a very long unknown id when it echoes it back', () => {
    expect(
      problemOf({ stop_id: 'x'.repeat(500), time: '09:00' })?.length,
    ).toBeLessThan(100);
  });

  it.each(['9:00', '25:00', '15:00 PM', 'noon', ''])(
    'asks for HH:MM when the time is "%s"',
    (time) => {
      expect(problemOf({ stop_id: 'a', time })).toBe(
        'The time must be written as 24-hour HH:MM, for example 15:00.',
      );
    },
  );
});
