import { describe, expect, it } from 'vitest';
import { isLodging } from './isLodging.ts';

describe('isLodging', () => {
  it.each([
    'Lodging',
    'Hotel',
    'Extended Stay Hotel',
    'Motel',
    'Inn',
    'Resort Hotel',
    'Hostel',
    'Campground',
    'Camping Cabin',
    'RV Park',
    'Bed & Breakfast',
    'Guest House',
    'Cottage',
  ])('counts %s as lodging', (placeType) => {
    expect(isLodging(placeType)).toBe(true);
  });

  it.each([
    'Restaurant',
    'Winery',
    'State Park',
    'Beach',
    'Coffee Shop',
    'Dinner',
  ])('does not count %s as lodging', (placeType) => {
    expect(isLodging(placeType)).toBe(false);
  });

  it('does not count a stop with no type', () => {
    expect(isLodging(null)).toBe(false);
  });
});
