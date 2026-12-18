import { describe, expect, it } from 'vitest';
import { parseHours } from './parseHours.ts';

describe('parseHours', () => {
  it('splits pipe-separated days into rows', () => {
    const hours =
      'Monday: 8:00 AM – 8:00 PM | Tuesday: 9:00 AM – 5:00 PM | Sunday: Closed';

    expect(parseHours(hours)).toEqual([
      { day: 'Monday', times: '8:00 AM – 8:00 PM' },
      { day: 'Tuesday', times: '9:00 AM – 5:00 PM' },
      { day: 'Sunday', times: 'Closed' },
    ]);
  });

  it('splits line-separated days into rows', () => {
    expect(parseHours('Monday: 8 AM – 5 PM\nTuesday: Closed')).toEqual([
      { day: 'Monday', times: '8 AM – 5 PM' },
      { day: 'Tuesday', times: 'Closed' },
    ]);
  });

  it('returns no rows for text that is not a weekly schedule', () => {
    expect(parseHours('Open daily from sunrise')).toEqual([]);
    expect(parseHours('Lunch: 12 PM – 2 PM')).toEqual([]);
  });

  it('returns no rows when one entry is not a weekday', () => {
    expect(parseHours('Monday: 8 AM – 5 PM | Holidays: Closed')).toEqual([]);
  });

  it('returns no rows for an empty string', () => {
    expect(parseHours('')).toEqual([]);
  });
});
