import { describe, expect, it } from 'vitest';
import { formatHhmm } from './formatHhmm.ts';
import { parseHhmm } from './parseHhmm.ts';

describe('formatHhmm', () => {
  it('writes minutes after midnight as a 24-hour time', () => {
    expect(formatHhmm(570)).toBe('09:30');
    expect(formatHhmm(900)).toBe('15:00');
  });

  it('pads midnight and single digits', () => {
    expect(formatHhmm(0)).toBe('00:00');
    expect(formatHhmm(65)).toBe('01:05');
  });

  it('writes the end of the day as 24:00', () => {
    expect(formatHhmm(1440)).toBe('24:00');
  });

  it('round-trips with parseHhmm', () => {
    expect(parseHhmm(formatHhmm(1234))).toBe(1234);
  });
});
