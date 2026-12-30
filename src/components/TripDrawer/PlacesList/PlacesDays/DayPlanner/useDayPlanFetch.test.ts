import { renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchDayPlan } from '../../../../../services/dayPlan.ts';
import { goodPlan, request } from '../../../../../test/dayPlanFixtures.ts';
import { useDayPlanFetch } from './useDayPlanFetch.ts';

vi.mock('../../../../../services/dayPlan.ts', () => ({
  fetchDayPlan: vi.fn(),
}));

const sentSignal = (call = 0): AbortSignal | undefined =>
  vi.mocked(fetchDayPlan).mock.calls[call][2];

beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(fetchDayPlan).mockResolvedValue(goodPlan);
});

describe('useDayPlanFetch', () => {
  it('reuses the last plan when nothing about the day changed', async () => {
    const { result } = renderHook(() => useDayPlanFetch());

    await result.current.fetchPlan(request, vi.fn());

    expect(await result.current.fetchPlan(request, vi.fn())).toEqual(goodPlan);
    expect(fetchDayPlan).toHaveBeenCalledTimes(1);
  });

  it('asks again when the stops to keep in place change', async () => {
    const { result } = renderHook(() => useDayPlanFetch());

    await result.current.fetchPlan(request, vi.fn());
    await result.current.fetchPlan({ ...request, fixedIds: ['a'] }, vi.fn());

    expect(fetchDayPlan).toHaveBeenCalledTimes(2);
  });

  it('stops the running request when cancelled', () => {
    vi.mocked(fetchDayPlan).mockReturnValue(new Promise(() => {}));
    const { result } = renderHook(() => useDayPlanFetch());

    void result.current.fetchPlan(request, vi.fn());
    result.current.cancel();

    expect(sentSignal()?.aborted).toBe(true);
  });

  it('stops the running request when the planner goes away', () => {
    vi.mocked(fetchDayPlan).mockReturnValue(new Promise(() => {}));
    const { result, unmount } = renderHook(() => useDayPlanFetch());

    void result.current.fetchPlan(request, vi.fn());
    unmount();

    expect(sentSignal()?.aborted).toBe(true);
  });
});
