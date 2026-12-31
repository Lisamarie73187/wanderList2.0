import { describe, expect, it } from 'vitest';
import { buildStop } from '../test/dayPlanFixtures.ts';
import { findClosedProblem } from './findClosedProblem.ts';

const stops = [
  buildStop('trail', 'Bar Hill Trail'),
  buildStop('bakery', 'Corner Bakery', 'Tuesday: 7:00 – 11:00 AM'),
  buildStop('winery', 'Red Clay Vineyard', 'Tuesday: 11:00 AM – 5:00 PM'),
  buildStop('museum', 'Mill Museum', 'Tuesday: Closed'),
];

const problemAt = (id: string, time: string, weekday: string | null) =>
  findClosedProblem([{ id, time }], stops, weekday);

describe('findClosedProblem', () => {
  it('names the stop, the time and when it is open', () => {
    expect(problemAt('bakery', '15:00', 'Tuesday')).toBe(
      '"bakery" is closed at 15:00. It is open 07:00-11:00.',
    );
  });

  it('lists every closed stop at once', () => {
    const problem = findClosedProblem(
      [
        { id: 'winery', time: '09:00' },
        { id: 'bakery', time: '12:00' },
      ],
      stops,
      'Tuesday',
    );

    expect(problem).toContain('"winery" is closed at 09:00.');
    expect(problem).toContain('"bakery" is closed at 12:00.');
  });

  it.each([
    ['the stop is open', 'winery', '11:00', 'Tuesday'],
    ['the hours are unknown', 'trail', '15:00', 'Tuesday'],
    ['the day has no date', 'bakery', '15:00', null],
    [
      'no time would work, because it is closed all day',
      'museum',
      '10:00',
      'Tuesday',
    ],
  ])('finds nothing when %s', (_name, id, time, weekday) => {
    expect(problemAt(id, time, weekday)).toBeNull();
  });
});
