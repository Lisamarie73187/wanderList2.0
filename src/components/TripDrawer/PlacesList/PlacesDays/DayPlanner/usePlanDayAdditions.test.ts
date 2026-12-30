import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchDayPlan } from '../../../../../services/dayPlan.ts';
import { createPlace } from '../../../../../test/createPlace.ts';
import { createQueryWrapper } from '../../../../../test/createQueryWrapper.tsx';
import type { DayPlan } from '../../../../../types/dayPlan.ts';
import { usePlanDay } from './usePlanDay.ts';

const { reorderDay, applyDayPlan } = vi.hoisted(() => ({
  reorderDay: vi.fn(),
  applyDayPlan: vi.fn(),
}));

vi.mock('../../../../../hooks/useTripPlaces.ts', () => ({
  useTripPlaces: () => ({
    reorderDay,
    applyDayPlan,
    isSaving: false,
    settledDays: [],
  }),
}));
vi.mock('../../../../../services/dayPlan.ts', () => ({
  fetchDayPlan: vi.fn(),
}));
vi.mock('../../../../../services/mocks/isMockApis.ts', () => ({
  IS_MOCK_APIS: false,
}));

const places = [createPlace('a', 1, 0), createPlace('b', 1, 1)];
const lunch = {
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
const plan: DayPlan = {
  order: [
    { id: 'b', time: '09:00' },
    { id: 'a', time: '11:00' },
  ],
  reason: 'Starts at b and ends at a.',
  suggestions: [
    {
      place: lunch,
      gap: 'Lunch after b',
      afterStopId: 'b',
      reason: 'Pizza close to b.',
    },
  ],
};

const renderWithPlan = async () => {
  vi.mocked(fetchDayPlan).mockResolvedValue(plan);
  const hook = renderHook(() => usePlanDay(places, 1, '2026-12-28'), {
    wrapper: createQueryWrapper(),
  });

  act(() => hook.result.current.planDay([]));
  await waitFor(() => expect(hook.result.current.plan).toEqual(plan));

  return hook;
};

beforeEach(() => {
  vi.resetAllMocks();
  reorderDay.mockResolvedValue(true);
  applyDayPlan.mockResolvedValue(true);
});

describe('usePlanDay with suggested places', () => {
  it('adds the chosen places with the new order', async () => {
    const { result } = await renderWithPlan();

    await act(() => result.current.apply(['g-lunch']));

    expect(applyDayPlan).toHaveBeenCalledWith({
      day: 1,
      orderedIds: ['b', 'a'],
      additions: [{ place: lunch, afterId: 'b' }],
    });
    expect(reorderDay).not.toHaveBeenCalled();
    await waitFor(() => expect(result.current.plan).toBeNull());
  });

  it('only reorders when no place is chosen', async () => {
    const { result } = await renderWithPlan();

    await act(() => result.current.apply([]));

    expect(reorderDay).toHaveBeenCalledWith(1, ['b', 'a']);
    expect(applyDayPlan).not.toHaveBeenCalled();
  });

  it('keeps the review open with an error when adding fails', async () => {
    applyDayPlan.mockResolvedValue(false);
    const { result } = await renderWithPlan();

    await act(() => result.current.apply(['g-lunch']));

    expect(result.current.hasApplyError).toBe(true);
  });
});
