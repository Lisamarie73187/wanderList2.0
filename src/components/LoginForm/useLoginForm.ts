import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import {
  signInWithGoogle,
  signInWithPassword,
  signUpWithPassword,
} from '../../services/auth.ts';
import type { Credentials } from '../../types/session.ts';
import {
  EMAIL_ERROR,
  LOGIN_COPY,
  MIN_PASSWORD_LENGTH,
  PASSWORD_ERROR,
  type LoginMode,
} from './constants.ts';
import type { LoginFormErrors } from './types.ts';

const submitByMode: Record<
  LoginMode,
  (credentials: Credentials) => Promise<void>
> = {
  signIn: signInWithPassword,
  signUp: signUpWithPassword,
};

const getErrors = ({ email, password }: Credentials): LoginFormErrors => {
  const errors: LoginFormErrors = {};

  if (!email.includes('@')) {
    errors.email = EMAIL_ERROR;
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    errors.password = PASSWORD_ERROR;
  }

  return errors;
};

export const useLoginForm = (onSignedIn: () => void) => {
  const [mode, setMode] = useState<LoginMode>('signIn');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const passwordMutation = useMutation({
    mutationFn: (credentials: Credentials) => submitByMode[mode](credentials),
    onSuccess: onSignedIn,
  });
  const googleMutation = useMutation({ mutationFn: signInWithGoogle });

  const handleSubmit = () => {
    const nextErrors = getErrors({ email, password });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    googleMutation.reset();
    passwordMutation.mutate({ email: email.trim(), password });
  };

  const handleSwitchMode = () => {
    setMode(LOGIN_COPY[mode].switchTo);
    setErrors({});
    passwordMutation.reset();
  };

  const handleGoogle = () => {
    passwordMutation.reset();
    googleMutation.mutate();
  };

  return {
    mode,
    email,
    password,
    errors,
    isSubmitting: passwordMutation.isPending || passwordMutation.isSuccess,
    isGoogleLoading: googleMutation.isPending,
    hasPasswordError: passwordMutation.isError,
    hasGoogleError: googleMutation.isError,
    setEmail,
    setPassword,
    handleSubmit,
    handleSwitchMode,
    handleGoogle,
  };
};
