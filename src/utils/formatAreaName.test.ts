import { describe, expect, it } from 'vitest';
import { formatAreaName } from './formatAreaName.ts';

describe('formatAreaName', () => {
  it('joins the place, county and state, then adds the country', () => {
    const name = formatAreaName([
      {
        properties: {
          name: 'San Diego',
          place_formatted: 'California, United States',
        },
      },
      {
        properties: {
          name: 'San Diego County',
          place_formatted: 'California, United States',
        },
      },
      { properties: { name: 'California', place_formatted: 'United States' } },
    ]);

    expect(name).toBe('San Diego, San Diego County, California, United States');
  });

  it('returns null when there is nothing there, like open ocean', () => {
    expect(formatAreaName([])).toBeNull();
    expect(formatAreaName([{ properties: {} }, {}])).toBeNull();
  });

  it('works without a country', () => {
    expect(formatAreaName([{ properties: { name: 'Somewhere' } }])).toBe(
      'Somewhere',
    );
  });
});
