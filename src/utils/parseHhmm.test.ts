import { describe, expect, it } from 'vitest';
import { parseHhmm } from './parseHhmm.ts';

describe('parseHhmm', () => {
  it.each([
    ['00:00', 0],
    ['09:30', 570],
    ['15:00', 900],
    ['23:59', 1439],
  ])('turns "%s" into %i minutes', (text, minutes) => {
    expect(parseHhmm(text)).toBe(minutes);
  });

  it.each(['9:30', '24:00', '12:60', '12:5', '3pm', '15:00 ', '', 'noon'])(
    'returns null for "%s"',
    (text) => {
      expect(parseHhmm(text)).toBeNull();
    },
  );
});
