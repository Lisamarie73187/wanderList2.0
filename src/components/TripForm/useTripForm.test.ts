import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ensureSession } from '../../services/auth.ts';
import { createTrip, updateTrip } from '../../services/trips.ts';
import { createQueryWrapper } from '../../test/createQueryWrapper.tsx';
import type { Trip } from '../../types/trip.ts';
import { useTripForm } from './useTripForm.ts';

vi.mock('../../services/auth.ts', () => ({ ensureSession: vi.fn() }));
vi.mock('../../services/trips.ts', () => ({
  createTrip: vi.fn(),
  updateTrip: vi.fn(),
}));

const saved: Trip = { id: 't1', name: 'Spain', startDate: '', endDate: '' };
const onSaved = vi.fn();

beforeEach(() => {
  vi.resetAllMocks();
});

describe('useTripForm', () => {
  it('starts a session before creating a trip', async () => {
    const calls: string[] = [];
    vi.mocked(ensureSession).mockImplementation(async () => {
      calls.push('session');
    });
    vi.mocked(createTrip).mockImplementation(async () => {
      calls.push('create');
      return saved;
    });
    const { result } = renderHook(() => useTripForm(onSaved), {
      wrapper: createQueryWrapper(),
    });

    act(() => result.current.setValue('name', 'Spain'));
    act(() => result.current.handleSubmit());

    await waitFor(() => expect(onSaved).toHaveBeenCalledWith(saved));
    expect(calls).toEqual(['session', 'create']);
  });

  it('does not create a trip when the session cannot start', async () => {
    vi.mocked(ensureSession).mockRejectedValue(new Error('blocked'));
    const { result } = renderHook(() => useTripForm(onSaved), {
      wrapper: createQueryWrapper(),
    });

    act(() => result.current.setValue('name', 'Spain'));
    act(() => result.current.handleSubmit());

    await waitFor(() => expect(result.current.saveError).toBeTruthy());
    expect(createTrip).not.toHaveBeenCalled();
  });

  it('updates an existing trip without starting a session', async () => {
    vi.mocked(updateTrip).mockResolvedValue(saved);
    const { result } = renderHook(() => useTripForm(onSaved, saved), {
      wrapper: createQueryWrapper(),
    });

    act(() => result.current.handleSubmit());

    await waitFor(() => expect(onSaved).toHaveBeenCalledWith(saved));
    expect(ensureSession).not.toHaveBeenCalled();
  });
});
