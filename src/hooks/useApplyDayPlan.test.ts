import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchPlaceDetails } from '../services/placeDetails.ts';
import {
  createPlace as savePlace,
  updatePlacePositions,
} from '../services/places.ts';
import { createPlace } from '../test/createPlace.ts';
import { createQueryWrapper } from '../test/createQueryWrapper.tsx';
import type { ExplorePlace } from '../types/explorePlace.ts';
import type { PlaceDetails } from '../types/placeDetails.ts';
import { useApplyDayPlan } from './useApplyDayPlan.ts';

vi.mock('../services/placeDetails.ts', () => ({ fetchPlaceDetails: vi.fn() }));
vi.mock('../services/places.ts', () => ({
  createPlace: vi.fn(),
  updatePlacePositions: vi.fn(),
}));

const places = [createPlace('trail', 1, 0), createPlace('winery', 1, 1)];

const lunch: ExplorePlace = {
  googlePlaceId: 'g-lunch',
  name: 'Pizza Barn',
  address: '2 Main St',
  rating: 4.7,
  reviewCount: 1200,
  website: null,
  primaryType: 'restaurant',
  placeType: 'Restaurant',
  summary: null,
  lat: 45,
  lng: -123,
};

const details: PlaceDetails = {
  google_place_id: 'g-lunch',
  name: 'Pizza Barn',
  address: '2 Main St',
  lat: 45,
  lng: -123,
  rating: 4.7,
  review_count: 1200,
  hours: null,
  category: 'Restaurant',
  phone: null,
  website: null,
  description: null,
};

const render = (setPlaces = vi.fn()) =>
  renderHook(() => useApplyDayPlan('trip-1', places, setPlaces), {
    wrapper: createQueryWrapper(),
  });

beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(fetchPlaceDetails).mockResolvedValue(details);
  vi.mocked(savePlace).mockResolvedValue(createPlace('lunch', 1, 2));
  vi.mocked(updatePlacePositions).mockResolvedValue();
});

describe('useApplyDayPlan', () => {
  it('adds the chosen place after its stop and saves the new order', async () => {
    const setPlaces = vi.fn();
    const { result } = render(setPlaces);
    let isSaved = false;

    await act(async () => {
      isSaved = await result.current.applyDayPlan({
        day: 1,
        orderedIds: ['winery', 'trail'],
        additions: [{ place: lunch, afterId: 'trail' }],
      });
    });

    const saved = vi.mocked(updatePlacePositions).mock.calls[0][0];
    const finalPlaces = setPlaces.mock.calls.at(-1)?.[0];

    expect(isSaved).toBe(true);
    expect(vi.mocked(savePlace).mock.calls[0][0]).toMatchObject({
      tripId: 'trip-1',
      details,
      day: 1,
      orderIndex: 2,
    });
    expect(
      Object.fromEntries(saved.map(({ id, order_index }) => [id, order_index])),
    ).toEqual({ winery: 0, trail: 1 });
    expect(
      finalPlaces
        .toSorted(
          (first: { order_index: number }, second: { order_index: number }) =>
            first.order_index - second.order_index,
        )
        .map(({ id }: { id: string }) => id),
    ).toEqual(['winery', 'trail', 'lunch']);
  });

  it('keeps a place that was added when a later step fails', async () => {
    const setPlaces = vi.fn();
    const { result } = render(setPlaces);
    let isSaved = true;

    vi.mocked(updatePlacePositions).mockRejectedValue(new Error('offline'));

    await act(async () => {
      isSaved = await result.current.applyDayPlan({
        day: 1,
        orderedIds: ['winery', 'trail'],
        additions: [{ place: lunch, afterId: 'trail' }],
      });
    });

    expect(isSaved).toBe(false);
    expect(
      setPlaces.mock.calls[0][0].map(({ id }: { id: string }) => id),
    ).toEqual(['trail', 'winery', 'lunch']);
  });
});
