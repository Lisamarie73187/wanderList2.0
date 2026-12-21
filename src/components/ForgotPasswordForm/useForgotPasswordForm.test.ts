import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { requestPasswordReset } from '../../services/auth.ts';
import { createQueryWrapper } from '../../test/createQueryWrapper.tsx';
import { useForgotPasswordForm } from './useForgotPasswordForm.ts';

vi.mock('../../services/auth.ts', () => ({ requestPasswordReset: vi.fn() }));

const renderForm = () =>
  renderHook(() => useForgotPasswordForm(), { wrapper: createQueryWrapper() });

beforeEach(() => {
  vi.resetAllMocks();
});

describe('useForgotPasswordForm', () => {
  it('asks for a valid email before sending', () => {
    const { result } = renderForm();

    act(() => result.current.setEmail('nope'));
    act(() => result.current.handleSubmit());

    expect(result.current.emailError).toBeDefined();
    expect(requestPasswordReset).not.toHaveBeenCalled();
  });

  it('sends the trimmed email and reports it was sent', async () => {
    vi.mocked(requestPasswordReset).mockResolvedValue();
    const { result } = renderForm();

    act(() => result.current.setEmail(' a@b.com '));
    act(() => result.current.handleSubmit());

    await waitFor(() => expect(result.current.isSent).toBe(true));
    expect(requestPasswordReset).toHaveBeenCalledWith('a@b.com');
  });

  it('flags a failure to send', async () => {
    vi.mocked(requestPasswordReset).mockRejectedValue(new Error('limit'));
    const { result } = renderForm();

    act(() => result.current.setEmail('a@b.com'));
    act(() => result.current.handleSubmit());

    await waitFor(() => expect(result.current.hasError).toBe(true));
    expect(result.current.isSent).toBe(false);
  });
});
