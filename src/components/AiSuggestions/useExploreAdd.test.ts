import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ExploreResult } from '../../types/exploreResult.ts';
import { useExploreAdd } from './useExploreAdd.ts';

const { handlePick, mockState } = vi.hoisted(() => ({
  handlePick: vi.fn(),
  mockState: { isMock: false },
}));

vi.mock('../AddPlace/useAddPlace.ts', () => ({
  useAddPlace: () => ({ handlePick }),
}));
vi.mock('../../hooks/useTripPlaces.ts', () => ({
  useTripPlaces: () => ({
    days: [
      {
        day: 1,
        places: [{ google_place_id: 'in-trip' }, { google_place_id: null }],
      },
      { day: 2, places: [{ google_place_id: 'also-in-trip' }] },
    ],
  }),
}));
vi.mock('../../services/mocks/isMockApis.ts', () => ({
  get IS_MOCK_APIS() {
    return mockState.isMock;
  },
}));

const place: ExploreResult = {
  googlePlaceId: 'abc',
  name: 'Bean There',
  address: '1 Main St',
  rating: 4.6,
  reviewCount: 320,
  website: null,
  primaryType: 'coffee_shop',
  placeType: 'Coffee shop',
  summary: null,
  lat: 32.7,
  lng: -117.2,
  photoSrc: null,
};

beforeEach(() => {
  vi.clearAllMocks();
  mockState.isMock = false;
});

describe('useExploreAdd', () => {
  it('collects the Google ids of every place already in the trip', () => {
    const { result } = renderHook(() => useExploreAdd());

    expect(result.current.addedIds).toEqual(
      new Set(['in-trip', 'also-in-trip']),
    );
  });

  it('starts the add flow with the place facts', () => {
    const { result } = renderHook(() => useExploreAdd());

    result.current.pick(place);

    expect(handlePick).toHaveBeenCalledWith(
      { googlePlaceId: 'abc', name: 'Bean There', address: '1 Main St' },
      expect.any(String),
    );
  });

  it('never starts the add flow for fake places in mock mode', () => {
    mockState.isMock = true;
    const { result } = renderHook(() => useExploreAdd());

    result.current.pick(place);

    expect(handlePick).not.toHaveBeenCalled();
  });
});
