import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  linkGoogle,
  signInWithGoogle,
  signInWithPassword,
  signUpWithPassword,
  upgradeWithPassword,
} from '../../services/auth.ts';
import { createQueryWrapper } from '../../test/createQueryWrapper.tsx';
import type { LoginMode } from './constants.ts';
import { useLoginForm } from './useLoginForm.ts';

vi.mock('../../services/auth.ts', () => ({
  signInWithPassword: vi.fn(),
  signUpWithPassword: vi.fn(),
  signInWithGoogle: vi.fn(),
  upgradeWithPassword: vi.fn(),
  linkGoogle: vi.fn(),
}));

const onSignedIn = vi.fn();

const renderForm = (isGuest = false, initialMode: LoginMode = 'signIn') =>
  renderHook(() => useLoginForm(onSignedIn, isGuest, initialMode), {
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

  it('upgrades a guest instead of creating a new account', async () => {
    vi.mocked(upgradeWithPassword).mockResolvedValue();
    const { result } = renderForm(true);

    act(() => result.current.handleSwitchMode());
    fill(result, 'a@b.com', 'secret1');
    act(() => result.current.handleSubmit());

    await waitFor(() => expect(onSignedIn).toHaveBeenCalled());
    expect(upgradeWithPassword).toHaveBeenCalled();
    expect(signUpWithPassword).not.toHaveBeenCalled();
  });

  it('links Google to a guest who is creating an account', async () => {
    vi.mocked(linkGoogle).mockResolvedValue();
    const { result } = renderForm(true);

    act(() => result.current.handleSwitchMode());
    act(() => result.current.handleGoogle());

    await waitFor(() => expect(linkGoogle).toHaveBeenCalled());
    expect(signInWithGoogle).not.toHaveBeenCalled();
  });

  it('signs a guest in to an existing Google account in sign in mode', async () => {
    vi.mocked(signInWithGoogle).mockResolvedValue();
    const { result } = renderForm(true);

    act(() => result.current.handleGoogle());

    await waitFor(() => expect(signInWithGoogle).toHaveBeenCalled());
    expect(linkGoogle).not.toHaveBeenCalled();
  });

  it('flags an email that already has an account', async () => {
    vi.mocked(upgradeWithPassword).mockRejectedValue({
      code: 'email_exists',
    });
    const { result } = renderForm(true);

    act(() => result.current.handleSwitchMode());
    fill(result, 'taken@b.com', 'secret1');
    act(() => result.current.handleSubmit());

    await waitFor(() => expect(result.current.isEmailTaken).toBe(true));
  });

  it('can start in create-account mode and reports the mode on success', async () => {
    vi.mocked(upgradeWithPassword).mockResolvedValue(undefined);
    const { result } = renderForm(true, 'signUp');

    expect(result.current.mode).toBe('signUp');
    fill(result, 'new@b.com', 'secret1');
    act(() => result.current.handleSubmit());

    await waitFor(() => expect(onSignedIn).toHaveBeenCalledWith('signUp'));
  });
});
