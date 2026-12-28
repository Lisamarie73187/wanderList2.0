import { describe, expect, it } from 'vitest';
import { parseTimeRange } from './parseTimeRange.ts';

describe('parseTimeRange', () => {
  it('reads a start and an end', () => {
    expect(parseTimeRange('8:00 AM – 8:00 PM')).toEqual({
      start: 480,
      end: 1200,
    });
  });

  it('reads times with no minutes', () => {
    expect(parseTimeRange('8 AM – 5 PM')).toEqual({ start: 480, end: 1020 });
  });

  it.each([
    ['an en dash', '9:00 AM – 5:00 PM'],
    ['an em dash', '9:00 AM — 5:00 PM'],
    ['a hyphen', '9:00 AM - 5:00 PM'],
    ['no spaces', '9:00 AM-5:00 PM'],
    ['thin spaces', '9:00 AM – 5:00 PM'],
  ])('reads a range separated by %s', (_name, text) => {
    expect(parseTimeRange(text)).toEqual({ start: 540, end: 1020 });
  });

  it('keeps the times as written when the range runs past midnight', () => {
    expect(parseTimeRange('6:00 PM – 2:00 AM')).toEqual({
      start: 1080,
      end: 120,
    });
  });

  it.each([
    'Closed',
    'Open 24 hours',
    '8:00 AM',
    '8:00 AM – 5',
    'sunrise – sunset',
    '8 AM – 12 PM – 5 PM',
    '',
  ])('returns null for "%s"', (text) => {
    expect(parseTimeRange(text)).toBeNull();
  });

  it('lets a start with no AM or PM borrow it from the end', () => {
    expect(parseTimeRange('5:00 – 9:00 PM')).toEqual({
      start: 1020,
      end: 1260,
    });
    expect(parseTimeRange('9 – 11 AM')).toEqual({ start: 540, end: 660 });
    expect(parseTimeRange('11:30 – 12:30 PM')).toBeNull();
  });

  it('does not guess when the borrowed AM or PM puts the start after the end', () => {
    expect(parseTimeRange('11:00 – 2:00 PM')).toBeNull();
  });

  it('still needs the end to have an AM or PM', () => {
    expect(parseTimeRange('5:00 – 9:00')).toBeNull();
  });
});
