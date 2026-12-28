import { describe, expect, it } from 'vitest';
import { parseClockTime } from './parseClockTime.ts';

describe('parseClockTime', () => {
  it.each([
    ['8:00 AM', 480],
    ['9:30 PM', 1290],
    ['11:59 PM', 1439],
    ['1:05 AM', 65],
  ])('turns "%s" into %i minutes after midnight', (text, minutes) => {
    expect(parseClockTime(text)).toBe(minutes);
  });

  it('reads a time with no minutes', () => {
    expect(parseClockTime('8 AM')).toBe(480);
    expect(parseClockTime('5 PM')).toBe(1020);
  });

  it('treats 12 AM as midnight and 12 PM as noon', () => {
    expect(parseClockTime('12:00 AM')).toBe(0);
    expect(parseClockTime('12:30 AM')).toBe(30);
    expect(parseClockTime('12:00 PM')).toBe(720);
    expect(parseClockTime('12:45 PM')).toBe(765);
  });

  it('ignores capital letters and extra spaces', () => {
    expect(parseClockTime('  9 pm ')).toBe(1260);
    expect(parseClockTime('9:15am')).toBe(555);
  });

  it('reads the narrow no-break space Google puts before AM and PM', () => {
    expect(parseClockTime('11:00 AM')).toBe(660);
  });

  it.each(['', 'noon', 'Closed', '9:00', '13:00 PM', '0:30 AM', '9:60 AM'])(
    'returns null for "%s"',
    (text) => {
      expect(parseClockTime(text)).toBeNull();
    },
  );
});
