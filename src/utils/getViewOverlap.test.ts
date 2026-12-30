import { describe, expect, it } from 'vitest';
import { getViewOverlap } from './getViewOverlap.ts';

const searched = { north: 2, south: 0, east: 2, west: 0 };

describe('getViewOverlap', () => {
  it('is 1 when the view is the searched area', () => {
    expect(getViewOverlap(searched, searched)).toBe(1);
  });

  it('is 1 when the view is zoomed in inside the searched area', () => {
    expect(
      getViewOverlap(searched, {
        north: 1.5,
        south: 0.5,
        east: 1.5,
        west: 0.5,
      }),
    ).toBe(1);
  });

  it('is the share of the view that was searched after a pan', () => {
    expect(
      getViewOverlap(searched, { north: 2, south: 0, east: 3, west: 1 }),
    ).toBe(0.5);
  });

  it('is small after zooming far out', () => {
    expect(
      getViewOverlap(searched, { north: 4, south: -2, east: 4, west: -2 }),
    ).toBeCloseTo(4 / 36);
  });

  it('is 0 when the view does not touch the searched area', () => {
    expect(
      getViewOverlap(searched, { north: 6, south: 4, east: 6, west: 4 }),
    ).toBe(0);
  });
});
