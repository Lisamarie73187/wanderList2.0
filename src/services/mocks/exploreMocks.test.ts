import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  getMockCategories,
  getMockPlaces,
  getMockReasons,
} from './exploreMocks.ts';

const AREA = { north: 38.8, south: 38.3, east: -121.2, west: -121.8 };

const settle = async <Value>(promise: Promise<Value>): Promise<Value> => {
  await vi.runAllTimersAsync();

  return promise;
};

describe('exploreMocks', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('waits before answering so loading states can be seen', async () => {
    let isDone = false;
    void getMockPlaces(AREA).then(() => {
      isDone = true;
    });

    await vi.advanceTimersByTimeAsync(100);

    expect(isDone).toBe(false);

    await vi.runAllTimersAsync();

    expect(isDone).toBe(true);
  });

  it('gives four categories with no photos', async () => {
    const categories = await settle(getMockCategories());

    expect(categories).toHaveLength(4);
    expect(categories.every(({ photoSrc }) => photoSrc === null)).toBe(true);
  });

  it('places up to ten unique places inside the visible area', async () => {
    const places = await settle(getMockPlaces(AREA));

    expect(places.length).toBeLessThanOrEqual(10);
    expect(new Set(places.map((place) => place.googlePlaceId)).size).toBe(
      places.length,
    );
    places.forEach(({ lat, lng }) => {
      expect(lat).toBeGreaterThan(AREA.south);
      expect(lat).toBeLessThan(AREA.north);
      expect(lng).toBeGreaterThan(AREA.west);
      expect(lng).toBeLessThan(AREA.east);
    });
  });

  it('includes the awkward cases a design needs to see', async () => {
    const places = await settle(getMockPlaces(AREA));

    expect(places.some(({ rating }) => rating === null)).toBe(true);
    expect(places.some(({ placeType }) => placeType === null)).toBe(true);
    expect(places.some(({ name }) => name.length > 40)).toBe(true);
  });

  it('gives reasons only for places that exist and leaves some without', async () => {
    const places = await settle(getMockPlaces(AREA));
    const reasons = await settle(getMockReasons());
    const placeIds = new Set(places.map(({ googlePlaceId }) => googlePlaceId));

    expect(reasons.length).toBeGreaterThan(0);
    expect(reasons.length).toBeLessThan(places.length);
    reasons.forEach(({ id }) => expect(placeIds.has(id)).toBe(true));
  });
});
