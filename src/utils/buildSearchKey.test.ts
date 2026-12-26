import { describe, expect, it } from 'vitest';
import { buildSearchKey } from './buildSearchKey.ts';

const AREA = { north: 33.2, south: 32.5, east: -116.9, west: -117.5 };

describe('buildSearchKey', () => {
  it('ignores case and surrounding spaces in the phrase', () => {
    expect(buildSearchKey('  Coffee Shop ', AREA)).toBe(
      buildSearchKey('coffee shop', AREA),
    );
  });

  it('differs when the phrase or the area differs', () => {
    expect(buildSearchKey('coffee', AREA)).not.toBe(
      buildSearchKey('tea', AREA),
    );
    expect(buildSearchKey('coffee', AREA)).not.toBe(
      buildSearchKey('coffee', { ...AREA, north: 33.3 }),
    );
  });
});
