import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useSaveAccountModal } from './useSaveAccountModal.ts';

const push = vi.fn();
const onClose = vi.fn();

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push }),
}));

describe('useSaveAccountModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('stays on the trip after a guest creates an account', () => {
    const { result } = renderHook(() => useSaveAccountModal(onClose));

    act(() => result.current.handleSignedIn('signUp'));

    expect(onClose).toHaveBeenCalledOnce();
    expect(push).not.toHaveBeenCalled();
  });

  it('goes home after a guest signs in to another account', () => {
    const { result } = renderHook(() => useSaveAccountModal(onClose));

    act(() => result.current.handleSignedIn('signIn'));

    expect(onClose).toHaveBeenCalledOnce();
    expect(push).toHaveBeenCalledWith('/');
  });
});
