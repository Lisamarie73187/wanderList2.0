import { describe, expect, it } from 'vitest';
import { removeTrueHours } from './removeTrueHours.ts';

const windows = [{ start: 660, end: 1020 }];

describe('removeTrueHours', () => {
  it.each([
    '11:00 AM',
    '11 AM',
    '11:00',
    '11:00 a.m.',
    '5 PM',
    '17:00',
    '5:00',
  ])('removes %s, a real opening or closing time', (time) => {
    expect(removeTrueHours(`Winery at ${time}`, windows)).not.toMatch(/\d/);
  });

  it.each(['8:00 AM', '8 AM', '11 PM', '5:00 AM', '10:30', '99:00'])(
    'keeps %s, which is not an opening or closing time',
    (time) => {
      expect(removeTrueHours(`Winery at ${time}`, windows)).toContain(time);
    },
  );

  it('keeps a plain number, so a made-up length of time is still caught', () => {
    expect(removeTrueHours('Hike for 3 hours', windows)).toContain('3');
  });

  it('changes nothing when no hours are known', () => {
    const text = 'The winery opens at 11:00 AM';

    expect(removeTrueHours(text, [])).toBe(text);
  });
});
