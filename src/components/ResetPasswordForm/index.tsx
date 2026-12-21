'use client';

import { ErrorMessage, Input, PrimaryButton } from '../ui/index.ts';
import { SAVE_ERROR_MESSAGE } from './constants.ts';
import './ResetPasswordForm.css';
import { useResetPasswordForm } from './useResetPasswordForm.ts';

export interface ResetPasswordFormProps {
  onDone: () => void;
}

export const ResetPasswordForm = ({ onDone }: ResetPasswordFormProps) => {
  const {
    password,
    confirmPassword,
    errors,
    isSaving,
    hasError,
    setPassword,
    setConfirmPassword,
    handleSubmit,
  } = useResetPasswordForm(onDone);

  return (
    <form
      className="reset-password-form"
      aria-label="Set a new password"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        handleSubmit();
      }}
    >
      <Input
        id="reset-password"
        label="New password"
        type="password"
        autoComplete="new-password"
        value={password}
        onChange={setPassword}
        error={errors.password}
      />
      <Input
        id="reset-confirm-password"
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        value={confirmPassword}
        onChange={setConfirmPassword}
        error={errors.confirmPassword}
      />
      {hasError && <ErrorMessage type="error" message={SAVE_ERROR_MESSAGE} />}
      <PrimaryButton
        text="Save new password"
        type="submit"
        isLoading={isSaving}
      />
    </form>
  );
};
