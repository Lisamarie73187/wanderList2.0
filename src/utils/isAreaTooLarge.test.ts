import { describe, expect, it } from 'vitest';
import { isAreaTooLarge } from './isAreaTooLarge.ts';

describe('isAreaTooLarge', () => {
  it('accepts a city-sized view', () => {
    expect(
      isAreaTooLarge({ north: 33, south: 32.6, east: -117, west: -117.4 }),
    ).toBe(false);
  });

  it('rejects a view hundreds of miles across', () => {
    expect(
      isAreaTooLarge({ north: 40, south: 30, east: -110, west: -120 }),
    ).toBe(true);
  });
});
