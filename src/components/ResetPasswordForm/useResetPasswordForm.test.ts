import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { updatePassword } from '../../services/auth.ts';
import { createQueryWrapper } from '../../test/createQueryWrapper.tsx';
import { useResetPasswordForm } from './useResetPasswordForm.ts';

vi.mock('../../services/auth.ts', () => ({ updatePassword: vi.fn() }));

const onDone = vi.fn();

const renderForm = () =>
  renderHook(() => useResetPasswordForm(onDone), {
    wrapper: createQueryWrapper(),
  });

beforeEach(() => {
  vi.resetAllMocks();
});

describe('useResetPasswordForm', () => {
  it('rejects a password that is too short', () => {
    const { result } = renderForm();

    act(() => {
      result.current.setPassword('abc');
      result.current.setConfirmPassword('abc');
    });
    act(() => result.current.handleSubmit());

    expect(result.current.errors.password).toBeDefined();
    expect(updatePassword).not.toHaveBeenCalled();
  });

  it('rejects passwords that do not match', () => {
    const { result } = renderForm();

    act(() => {
      result.current.setPassword('secret1');
      result.current.setConfirmPassword('secret2');
    });
    act(() => result.current.handleSubmit());

    expect(result.current.errors.confirmPassword).toBeDefined();
    expect(updatePassword).not.toHaveBeenCalled();
  });

  it('saves the new password and finishes', async () => {
    vi.mocked(updatePassword).mockResolvedValue();
    const { result } = renderForm();

    act(() => {
      result.current.setPassword('secret1');
      result.current.setConfirmPassword('secret1');
    });
    act(() => result.current.handleSubmit());

    await waitFor(() => expect(onDone).toHaveBeenCalled());
    expect(updatePassword).toHaveBeenCalledWith('secret1');
  });

  it('flags a failed save', async () => {
    vi.mocked(updatePassword).mockRejectedValue(new Error('weak'));
    const { result } = renderForm();

    act(() => {
      result.current.setPassword('secret1');
      result.current.setConfirmPassword('secret1');
    });
    act(() => result.current.handleSubmit());

    await waitFor(() => expect(result.current.hasError).toBe(true));
    expect(onDone).not.toHaveBeenCalled();
  });
});
