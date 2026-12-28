import { describe, expect, it } from 'vitest';
import { getOpenWindows } from './getOpenWindows.ts';

describe('getOpenWindows', () => {
  it('returns one window for one range', () => {
    expect(getOpenWindows('9:00 AM – 5:00 PM')).toEqual([
      { start: 540, end: 1020 },
    ]);
  });

  it('returns a window for each shift in the day', () => {
    expect(getOpenWindows('11:00 AM – 2:00 PM, 5:00 PM – 9:00 PM')).toEqual([
      { start: 660, end: 840 },
      { start: 1020, end: 1260 },
    ]);
  });

  it('returns no windows for a day that is closed', () => {
    expect(getOpenWindows('Closed')).toEqual([]);
    expect(getOpenWindows('  closed ')).toEqual([]);
  });

  it('returns one window for the whole day when open 24 hours', () => {
    expect(getOpenWindows('Open 24 hours')).toEqual([{ start: 0, end: 1440 }]);
  });

  it('ends a window that runs past midnight at midnight', () => {
    expect(getOpenWindows('6:00 PM – 2:00 AM')).toEqual([
      { start: 1080, end: 1440 },
    ]);
  });

  it.each(['', 'Open daily from sunrise', '9:00 AM – late', 'Hours vary'])(
    'returns null when the hours cannot be read: "%s"',
    (text) => {
      expect(getOpenWindows(text)).toBeNull();
    },
  );

  it('returns null if any one shift cannot be read', () => {
    expect(getOpenWindows('9:00 AM – 12:00 PM, by appointment')).toBeNull();
  });

  it('reads a shift whose start borrows its AM or PM from the end', () => {
    expect(getOpenWindows('11:00 AM – 2:00 PM, 5:00 – 9:00 PM')).toEqual([
      { start: 660, end: 840 },
      { start: 1020, end: 1260 },
    ]);
  });
});
