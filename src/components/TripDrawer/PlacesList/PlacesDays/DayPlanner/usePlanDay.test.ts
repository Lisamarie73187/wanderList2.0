import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AiRequestError } from '../../../../../services/aiRequestError.ts';
import { fetchDayPlan } from '../../../../../services/dayPlan.ts';
import { createPlace } from '../../../../../test/createPlace.ts';
import { createQueryWrapper } from '../../../../../test/createQueryWrapper.tsx';
import { usePlanDay } from './usePlanDay.ts';

const { reorderDay, tripState } = vi.hoisted(() => ({
  reorderDay: vi.fn(),
  tripState: { isSaving: false },
}));

vi.mock('../../../../../hooks/useTripPlaces.ts', () => ({
  useTripPlaces: () => ({
    reorderDay,
    isSaving: tripState.isSaving,
    settledDays: [],
  }),
}));
vi.mock('../../../../../services/dayPlan.ts', () => ({
  fetchDayPlan: vi.fn(),
}));

const places = [
  createPlace('a', 1, 0),
  createPlace('b', 1, 1),
  createPlace('c', 2, 0),
];
const plan = {
  order: [
    { id: 'b', time: '09:00' },
    { id: 'a', time: '11:00' },
  ],
  reason: 'Starts at b and ends at a.',
  suggestions: [],
};

const render = (day = 1) =>
  renderHook(() => usePlanDay(places, day, '2026-12-28'), {
    wrapper: createQueryWrapper(),
  });

beforeEach(() => {
  vi.resetAllMocks();
  reorderDay.mockResolvedValue(true);
  tripState.isSaving = false;
});

describe('usePlanDay', () => {
  it('starts with no plan and nothing running', () => {
    const { result } = render();

    expect(result.current.plan).toBeNull();
    expect(result.current.isPlanning).toBe(false);
    expect(result.current.failure).toBeNull();
  });

  it('sends only that day’s stops and the weekday', async () => {
    vi.mocked(fetchDayPlan).mockResolvedValue(plan);
    const { result } = render();

    act(() => result.current.planDay(['b']));

    await waitFor(() => expect(result.current.plan).toEqual(plan));
    const [request] = vi.mocked(fetchDayPlan).mock.calls[0];
    expect(request.weekday).toBe('Monday');
    expect(request.stops.map(({ id }) => id)).toEqual(['a', 'b']);
    expect(request.fixedIds).toEqual(['b']);
  });

  it('shows that it is planning while the call runs', async () => {
    vi.mocked(fetchDayPlan).mockReturnValue(new Promise(() => {}));
    const { result } = render();

    act(() => result.current.planDay([]));

    await waitFor(() => expect(result.current.isPlanning).toBe(true));
  });

  it('says when the daily allowance is spent', async () => {
    vi.mocked(fetchDayPlan).mockRejectedValue(
      new AiRequestError('allowance_spent', 429),
    );
    const { result } = render();

    act(() => result.current.planDay([]));

    await waitFor(() => expect(result.current.failure).toBe('allowance_spent'));
    expect(result.current.plan).toBeNull();
  });

  it('treats a network error as a plain failure', async () => {
    vi.mocked(fetchDayPlan).mockRejectedValue(new TypeError('offline'));
    const { result } = render();

    act(() => result.current.planDay([]));

    await waitFor(() => expect(result.current.failure).toBe('failed'));
  });

  it('clears the plan on dismiss', async () => {
    vi.mocked(fetchDayPlan).mockResolvedValue(plan);
    const { result } = render();

    act(() => result.current.planDay([]));
    await waitFor(() => expect(result.current.plan).toEqual(plan));
    act(() => result.current.dismiss());

    await waitFor(() => expect(result.current.plan).toBeNull());
  });

  it('can only plan a day with at least two stops', () => {
    expect(render(1).result.current.canPlan).toBe(true);
    expect(render(2).result.current.canPlan).toBe(false);
  });

  it('saves the plan’s order for that day and closes the preview', async () => {
    vi.mocked(fetchDayPlan).mockResolvedValue(plan);
    const { result } = render();

    act(() => result.current.planDay([]));
    await waitFor(() => expect(result.current.plan).toEqual(plan));
    await act(() => result.current.apply());

    expect(reorderDay).toHaveBeenCalledWith(1, ['b', 'a']);
    await waitFor(() => expect(result.current.plan).toBeNull());
  });

  it('keeps the plan and flags the error when saving fails', async () => {
    vi.mocked(fetchDayPlan).mockResolvedValue(plan);
    reorderDay.mockResolvedValue(false);
    const { result } = render();

    act(() => result.current.planDay([]));
    await waitFor(() => expect(result.current.plan).toEqual(plan));
    await act(() => result.current.apply());

    expect(result.current.plan).toEqual(plan);
    expect(result.current.hasApplyError).toBe(true);

    act(() => result.current.dismiss());

    expect(result.current.hasApplyError).toBe(false);
  });

  it('does not apply while another save is running', async () => {
    vi.mocked(fetchDayPlan).mockResolvedValue(plan);
    tripState.isSaving = true;
    const { result } = render();

    act(() => result.current.planDay([]));
    await waitFor(() => expect(result.current.plan).toEqual(plan));
    await act(() => result.current.apply());

    expect(result.current.isApplying).toBe(true);
    expect(reorderDay).not.toHaveBeenCalled();
  });

  it('saves nothing when there is no plan to apply', async () => {
    const { result } = render();

    await act(() => result.current.apply());

    expect(reorderDay).not.toHaveBeenCalled();
  });

  it('marks the plan stale and will not apply it once the day changes', async () => {
    vi.mocked(fetchDayPlan).mockResolvedValue(plan);
    const { result, rerender } = renderHook(
      ({ dayPlaces }) => usePlanDay(dayPlaces, 1, '2026-12-28'),
      {
        initialProps: { dayPlaces: places },
        wrapper: createQueryWrapper(),
      },
    );

    act(() => result.current.planDay([]));
    await waitFor(() => expect(result.current.plan).toEqual(plan));
    expect(result.current.isPlanStale).toBe(false);

    rerender({ dayPlaces: [...places, createPlace('d', 1, 2)] });
    await act(() => result.current.apply());

    expect(result.current.isPlanStale).toBe(true);
    expect(reorderDay).not.toHaveBeenCalled();
  });
});
