import { describe, expect, it } from 'vitest';
import { createPlace } from '../test/createPlace.ts';
import { buildCurrentDayRows } from './buildCurrentDayRows.ts';

describe('buildCurrentDayRows', () => {
  it('lists only that day’s stops in their saved order, without times', () => {
    const places = [
      createPlace('b', 1, 1),
      createPlace('other', 2, 0),
      { ...createPlace('a', 1, 0), photo_url: 'https://example.com/a.jpg' },
    ];

    expect(buildCurrentDayRows(places, 1)).toEqual([
      {
        id: 'a',
        number: 1,
        name: 'a',
        photoSrc: 'https://example.com/a.jpg',
        timeLabel: null,
      },
      { id: 'b', number: 2, name: 'b', photoSrc: null, timeLabel: null },
    ]);
  });
});
