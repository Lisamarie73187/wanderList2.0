import { describe, expect, it } from 'vitest';
import { createPlace } from '../test/createPlace.ts';
import { buildDayPlanRows } from './buildDayPlanRows.ts';

const places = [createPlace('a', 1, 0), createPlace('b', 1, 1)];

describe('buildDayPlanRows', () => {
  it('lists the stops in the plan’s order with new numbers and time labels', () => {
    const rows = buildDayPlanRows(
      {
        order: [
          { id: 'b', time: '09:30' },
          { id: 'a', time: '13:00' },
        ],
        reason: 'Reason.',
      },
      places,
    );

    expect(rows).toEqual([
      { id: 'b', number: 1, name: places[1].name, timeLabel: 'around 9:30 am' },
      { id: 'a', number: 2, name: places[0].name, timeLabel: 'around 1 pm' },
    ]);
  });

  it('skips a stop that is no longer on the day', () => {
    const rows = buildDayPlanRows(
      { order: [{ id: 'gone', time: '09:00' }], reason: 'Reason.' },
      places,
    );

    expect(rows).toEqual([]);
  });
});
