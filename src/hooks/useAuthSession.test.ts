import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getSession, onSessionChange } from '../services/auth.ts';
import type { UserSession } from '../types/session.ts';
import { useAuthSession } from './useAuthSession.ts';

vi.mock('../services/auth.ts', () => ({
  getSession: vi.fn(),
  onSessionChange: vi.fn(),
}));

const user: UserSession = {
  userId: 'u1',
  email: 'a@b.com',
  isGuest: false,
};

beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(onSessionChange).mockReturnValue(() => {});
});

describe('useAuthSession', () => {
  it('starts loading and then exposes the stored session', async () => {
    vi.mocked(getSession).mockResolvedValue(user);

    const { result } = renderHook(() => useAuthSession());

    expect(result.current.isLoading).toBe(true);
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.session).toEqual(user);
  });

  it('reports signed out when there is no session', async () => {
    vi.mocked(getSession).mockResolvedValue(null);

    const { result } = renderHook(() => useAuthSession());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.session).toBeNull();
  });

  it('exposes an error when the session cannot be read', async () => {
    vi.mocked(getSession).mockRejectedValue(new Error('network'));

    const { result } = renderHook(() => useAuthSession());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.error).toBeInstanceOf(Error);
  });

  it('follows sign in and sign out events', async () => {
    vi.mocked(getSession).mockResolvedValue(null);
    let emit: (session: UserSession | null) => void = () => {};
    vi.mocked(onSessionChange).mockImplementation((callback) => {
      emit = callback;
      return () => {};
    });

    const { result } = renderHook(() => useAuthSession());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    act(() => emit(user));
    expect(result.current.session).toEqual(user);
    act(() => emit(null));
    expect(result.current.session).toBeNull();
  });

  it('stops listening when unmounted', async () => {
    const unsubscribe = vi.fn();
    vi.mocked(getSession).mockResolvedValue(null);
    vi.mocked(onSessionChange).mockReturnValue(unsubscribe);

    const { unmount } = renderHook(() => useAuthSession());
    unmount();

    expect(unsubscribe).toHaveBeenCalled();
  });
});
