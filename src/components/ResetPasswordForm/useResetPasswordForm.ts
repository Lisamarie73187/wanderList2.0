import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { updatePassword } from '../../services/auth.ts';
import {
  MIN_PASSWORD_LENGTH,
  MISMATCH_ERROR,
  PASSWORD_ERROR,
} from './constants.ts';
import type { ResetPasswordErrors } from './types.ts';

const getErrors = (
  password: string,
  confirmPassword: string,
): ResetPasswordErrors => {
  const errors: ResetPasswordErrors = {};

  if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = PASSWORD_ERROR;
  } else if (password !== confirmPassword) {
    errors.confirmPassword = MISMATCH_ERROR;
  }

  return errors;
};

export const useResetPasswordForm = (onDone: () => void) => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<ResetPasswordErrors>({});
  const saveMutation = useMutation({
    mutationFn: (value: string) => updatePassword(value),
    onSuccess: onDone,
  });

  const handleSubmit = () => {
    const nextErrors = getErrors(password, confirmPassword);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    saveMutation.mutate(password);
  };

  return {
    password,
    confirmPassword,
    errors,
    isSaving: saveMutation.isPending || saveMutation.isSuccess,
    hasError: saveMutation.isError,
    setPassword,
    setConfirmPassword,
    handleSubmit,
  };
};
