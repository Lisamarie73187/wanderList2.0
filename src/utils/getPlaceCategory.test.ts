import { describe, expect, it } from 'vitest';
import { getPlaceCategory } from './getPlaceCategory.ts';

describe('getPlaceCategory', () => {
  it('maps known Google types to a category', () => {
    expect(getPlaceCategory('hiking_area')).toBe('hiking');
    expect(getPlaceCategory('coffee_shop')).toBe('coffee');
    expect(getPlaceCategory('winery')).toBe('wineries');
    expect(getPlaceCategory('museum')).toBe('museums');
    expect(getPlaceCategory('lodging')).toBe('hotels');
  });

  it('treats every kind of restaurant as a restaurant', () => {
    expect(getPlaceCategory('restaurant')).toBe('restaurants');
    expect(getPlaceCategory('pizza_restaurant')).toBe('restaurants');
    expect(getPlaceCategory('vegan_restaurant')).toBe('restaurants');
  });

  it('falls back to other for unknown or missing types', () => {
    expect(getPlaceCategory('spaceport')).toBe('other');
    expect(getPlaceCategory(null)).toBe('other');
  });

  it('does not treat object properties as types', () => {
    expect(getPlaceCategory('constructor')).toBe('other');
  });
});
