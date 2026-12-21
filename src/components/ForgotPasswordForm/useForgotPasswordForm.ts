import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { requestPasswordReset } from '../../services/auth.ts';
import { EMAIL_ERROR } from './constants.ts';

export const useForgotPasswordForm = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>();
  const resetMutation = useMutation({
    mutationFn: (value: string) => requestPasswordReset(value),
  });

  const handleSubmit = () => {
    if (!email.includes('@')) {
      setEmailError(EMAIL_ERROR);
      return;
    }

    setEmailError(undefined);
    resetMutation.mutate(email.trim());
  };

  return {
    email,
    emailError,
    isSending: resetMutation.isPending,
    isSent: resetMutation.isSuccess,
    hasError: resetMutation.isError,
    setEmail,
    handleSubmit,
  };
};
