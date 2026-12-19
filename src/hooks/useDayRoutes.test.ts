import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getRouteGeometry } from '../services/routes.ts';
import { createPlace } from '../test/createPlace.ts';
import { createQueryWrapper } from '../test/createQueryWrapper.tsx';
import { groupPlacesByDay } from '../utils/groupPlacesByDay.ts';
import { useDayRoutes } from './useDayRoutes.ts';

vi.mock('../services/routes.ts', () => ({ getRouteGeometry: vi.fn() }));

const days = groupPlacesByDay([
  { ...createPlace('a', 1, 0), lat: 1, lng: 10 },
  { ...createPlace('b', 1, 1), lat: 2, lng: 20 },
]);

beforeEach(() => {
  vi.resetAllMocks();
});

describe('useDayRoutes', () => {
  it('does not request routes while disabled', () => {
    const { result } = renderHook(() => useDayRoutes(days, false), {
      wrapper: createQueryWrapper(),
    });

    expect(getRouteGeometry).not.toHaveBeenCalled();
    expect(result.current.routes).toEqual([]);
  });

  it('returns the road geometry for each day when enabled', async () => {
    vi.mocked(getRouteGeometry).mockResolvedValue([
      [10, 1],
      [15, 1.5],
      [20, 2],
    ]);

    const { result } = renderHook(() => useDayRoutes(days, true), {
      wrapper: createQueryWrapper(),
    });

    await waitFor(() => expect(result.current.routes).toHaveLength(1));

    expect(result.current.routes[0].coordinates).toHaveLength(3);
    expect(result.current.hasFallback).toBe(false);
  });

  it('falls back to a straight line when no route is found', async () => {
    vi.mocked(getRouteGeometry).mockRejectedValue(new Error('No route'));

    const { result } = renderHook(() => useDayRoutes(days, true), {
      wrapper: createQueryWrapper(),
    });

    await waitFor(() => expect(result.current.routes).toHaveLength(1));

    expect(result.current.routes[0].coordinates).toEqual([
      [10, 1],
      [20, 2],
    ]);
    expect(result.current.hasFallback).toBe(true);
  });

  it('hides the routes again when turned off', async () => {
    vi.mocked(getRouteGeometry).mockResolvedValue([
      [10, 1],
      [20, 2],
    ]);

    const { result, rerender } = renderHook(
      ({ isEnabled }) => useDayRoutes(days, isEnabled),
      { initialProps: { isEnabled: true }, wrapper: createQueryWrapper() },
    );

    await waitFor(() => expect(result.current.routes).toHaveLength(1));
    rerender({ isEnabled: false });

    expect(result.current.routes).toEqual([]);
  });

  it('keeps a loaded day drawn while a newly added day is still loading', async () => {
    vi.mocked(getRouteGeometry)
      .mockResolvedValueOnce([
        [10, 1],
        [20, 2],
      ])
      .mockReturnValue(new Promise(() => {}));

    const moreDays = groupPlacesByDay([
      { ...createPlace('a', 1, 0), lat: 1, lng: 10 },
      { ...createPlace('b', 1, 1), lat: 2, lng: 20 },
      { ...createPlace('c', 2, 0), lat: 3, lng: 30 },
      { ...createPlace('d', 2, 1), lat: 4, lng: 40 },
    ]);

    const { result, rerender } = renderHook(
      ({ currentDays }) => useDayRoutes(currentDays, true),
      { initialProps: { currentDays: days }, wrapper: createQueryWrapper() },
    );

    await waitFor(() => expect(result.current.routes).toHaveLength(1));
    rerender({ currentDays: moreDays });

    expect(result.current.routes).toHaveLength(1);
    expect(result.current.routes[0].day).toBe(1);
  });
});
