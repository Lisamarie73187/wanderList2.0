import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  signInWithGoogle,
  signInWithPassword,
  signUpWithPassword,
} from '../../services/auth.ts';
import { createQueryWrapper } from '../../test/createQueryWrapper.tsx';
import { useLoginForm } from './useLoginForm.ts';

vi.mock('../../services/auth.ts', () => ({
  signInWithPassword: vi.fn(),
  signUpWithPassword: vi.fn(),
  signInWithGoogle: vi.fn(),
}));

const onSignedIn = vi.fn();

const renderForm = () =>
  renderHook(() => useLoginForm(onSignedIn), {
    wrapper: createQueryWrapper(),
  });

const fill = (
  result: ReturnType<typeof renderForm>['result'],
  email: string,
  password: string,
) => {
  act(() => {
    result.current.setEmail(email);
    result.current.setPassword(password);
  });
};

beforeEach(() => {
  vi.resetAllMocks();
});

describe('useLoginForm', () => {
  it('shows field errors and does not call the service for bad input', () => {
    const { result } = renderForm();

    fill(result, 'not-an-email', 'abc');
    act(() => result.current.handleSubmit());

    expect(result.current.errors.email).toBeDefined();
    expect(result.current.errors.password).toBeDefined();
    expect(signInWithPassword).not.toHaveBeenCalled();
  });

  it('signs in and reports success', async () => {
    vi.mocked(signInWithPassword).mockResolvedValue();
    const { result } = renderForm();

    fill(result, ' a@b.com ', 'secret1');
    act(() => result.current.handleSubmit());

    await waitFor(() => expect(onSignedIn).toHaveBeenCalled());
    expect(signInWithPassword).toHaveBeenCalledWith({
      email: 'a@b.com',
      password: 'secret1',
    });
  });

  it('flags a failed sign in', async () => {
    vi.mocked(signInWithPassword).mockRejectedValue(new Error('bad'));
    const { result } = renderForm();

    fill(result, 'a@b.com', 'secret1');
    act(() => result.current.handleSubmit());

    await waitFor(() => expect(result.current.hasPasswordError).toBe(true));
    expect(onSignedIn).not.toHaveBeenCalled();
  });

  it('creates an account after switching mode', async () => {
    vi.mocked(signUpWithPassword).mockResolvedValue();
    const { result } = renderForm();

    act(() => result.current.handleSwitchMode());
    expect(result.current.mode).toBe('signUp');
    fill(result, 'a@b.com', 'secret1');
    act(() => result.current.handleSubmit());

    await waitFor(() => expect(signUpWithPassword).toHaveBeenCalled());
    expect(signInWithPassword).not.toHaveBeenCalled();
  });

  it('clears an old error when the mode changes', async () => {
    vi.mocked(signInWithPassword).mockRejectedValue(new Error('bad'));
    const { result } = renderForm();

    fill(result, 'a@b.com', 'secret1');
    act(() => result.current.handleSubmit());
    await waitFor(() => expect(result.current.hasPasswordError).toBe(true));
    act(() => result.current.handleSwitchMode());

    await waitFor(() => expect(result.current.hasPasswordError).toBe(false));
  });

  it('flags a failed Google sign in', async () => {
    vi.mocked(signInWithGoogle).mockRejectedValue(new Error('blocked'));
    const { result } = renderForm();

    act(() => result.current.handleGoogle());

    await waitFor(() => expect(result.current.hasGoogleError).toBe(true));
  });
});
