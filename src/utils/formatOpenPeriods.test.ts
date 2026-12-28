import { describe, expect, it } from 'vitest';
import { formatOpenPeriods } from './formatOpenPeriods.ts';

describe('formatOpenPeriods', () => {
  it('writes each window as HH:MM-HH:MM', () => {
    expect(
      formatOpenPeriods([
        { start: 660, end: 840 },
        { start: 1020, end: 1260 },
      ]),
    ).toEqual(['11:00-14:00', '17:00-21:00']);
  });

  it('pads single digits with a zero', () => {
    expect(formatOpenPeriods([{ start: 65, end: 545 }])).toEqual([
      '01:05-09:05',
    ]);
  });

  it('writes the end of the day as 24:00', () => {
    expect(formatOpenPeriods([{ start: 0, end: 1440 }])).toEqual([
      '00:00-24:00',
    ]);
  });

  it('returns an empty list when there are no windows', () => {
    expect(formatOpenPeriods([])).toEqual([]);
  });

  it('returns null when the hours are unknown', () => {
    expect(formatOpenPeriods(null)).toBeNull();
  });
});
