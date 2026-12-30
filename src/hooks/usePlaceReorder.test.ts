import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { updatePlacePositions } from '../services/places.ts';
import { createPlace } from '../test/createPlace.ts';
import { createQueryWrapper } from '../test/createQueryWrapper.tsx';
import { usePlaceReorder } from './usePlaceReorder.ts';

vi.mock('../services/places.ts', () => ({ updatePlacePositions: vi.fn() }));

const places = [
  createPlace('a', 1, 0),
  createPlace('b', 1, 1),
  createPlace('c', 2, 0),
];

beforeEach(() => {
  vi.resetAllMocks();
});

describe('usePlaceReorder', () => {
  it('shows the new order at once and saves only the changed rows', async () => {
    const setPlaces = vi.fn();

    vi.mocked(updatePlacePositions).mockResolvedValue();

    const { result } = renderHook(() => usePlaceReorder(places, setPlaces), {
      wrapper: createQueryWrapper(),
    });

    act(() =>
      result.current.commitMove({ placeId: 'a', toDay: 1, toIndex: 1 }),
    );

    await waitFor(() => expect(updatePlacePositions).toHaveBeenCalledTimes(1));

    const saved = vi.mocked(updatePlacePositions).mock.calls[0][0];

    expect(saved.map(({ id }) => id).toSorted()).toEqual(['a', 'b']);
    expect(setPlaces).toHaveBeenCalledTimes(1);
    expect(result.current.moveError).toBeNull();
  });

  it('puts the old order back and exposes the error when saving fails', async () => {
    const failure = new Error('save failed');
    const setPlaces = vi.fn();

    vi.mocked(updatePlacePositions).mockRejectedValue(failure);

    const { result } = renderHook(() => usePlaceReorder(places, setPlaces), {
      wrapper: createQueryWrapper(),
    });

    act(() =>
      result.current.commitMove({ placeId: 'a', toDay: 1, toIndex: 1 }),
    );

    await waitFor(() => expect(result.current.moveError).toBe(failure));

    expect(setPlaces).toHaveBeenCalledTimes(2);
    expect(setPlaces).toHaveBeenLastCalledWith(places);
  });

  it('saves a whole day in a new order', async () => {
    const setPlaces = vi.fn();

    vi.mocked(updatePlacePositions).mockResolvedValue();

    const { result } = renderHook(() => usePlaceReorder(places, setPlaces), {
      wrapper: createQueryWrapper(),
    });

    await act(() => result.current.reorderDay(1, ['b', 'a']));

    await waitFor(() => expect(updatePlacePositions).toHaveBeenCalledTimes(1));

    const saved = vi.mocked(updatePlacePositions).mock.calls[0][0];

    expect(
      saved.map(({ id, order_index }) => [id, order_index]).toSorted(),
    ).toEqual([
      ['a', 1],
      ['b', 0],
    ]);
  });

  it('saves nothing when the day order does not match the day’s stops', async () => {
    const setPlaces = vi.fn();
    const { result } = renderHook(() => usePlaceReorder(places, setPlaces), {
      wrapper: createQueryWrapper(),
    });

    await act(() => result.current.reorderDay(1, ['b', 'c']));

    expect(updatePlacePositions).not.toHaveBeenCalled();
    expect(setPlaces).not.toHaveBeenCalled();
  });

  it('does nothing when the card is dropped where it started', () => {
    const setPlaces = vi.fn();
    const { result } = renderHook(() => usePlaceReorder(places, setPlaces), {
      wrapper: createQueryWrapper(),
    });

    act(() =>
      result.current.commitMove({ placeId: 'a', toDay: 1, toIndex: 0 }),
    );

    expect(updatePlacePositions).not.toHaveBeenCalled();
    expect(setPlaces).not.toHaveBeenCalled();
  });
});
