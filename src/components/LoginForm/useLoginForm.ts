import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import {
  linkGoogle,
  signInWithGoogle,
  signInWithPassword,
  signUpWithPassword,
  upgradeWithPassword,
} from '../../services/auth.ts';
import type { Credentials } from '../../types/session.ts';
import { isEmailTakenError } from '../../utils/isEmailTakenError.ts';
import {
  EMAIL_ERROR,
  LOGIN_COPY,
  MIN_PASSWORD_LENGTH,
  PASSWORD_ERROR,
  type LoginMode,
} from './constants.ts';
import type { LoginFormErrors } from './types.ts';

type SubmitHandler = (credentials: Credentials) => Promise<void>;
type RoleKey = 'guest' | 'member';

const submitByRole: Record<RoleKey, Record<LoginMode, SubmitHandler>> = {
  guest: { signIn: signInWithPassword, signUp: upgradeWithPassword },
  member: { signIn: signInWithPassword, signUp: signUpWithPassword },
};

const googleByRole: Record<RoleKey, Record<LoginMode, () => Promise<void>>> = {
  guest: { signIn: signInWithGoogle, signUp: linkGoogle },
  member: { signIn: signInWithGoogle, signUp: signInWithGoogle },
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

export const useLoginForm = (
  onSignedIn: (mode: LoginMode) => void,
  isGuest = false,
  initialMode: LoginMode = 'signIn',
) => {
  const roleKey: RoleKey = isGuest ? 'guest' : 'member';
  const [mode, setMode] = useState<LoginMode>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const passwordMutation = useMutation({
    mutationFn: (credentials: Credentials) =>
      submitByRole[roleKey][mode](credentials),
    onSuccess: () => onSignedIn(mode),
  });
  const googleMutation = useMutation({
    mutationFn: () => googleByRole[roleKey][mode](),
  });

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
    isEmailTaken: isEmailTakenError(passwordMutation.error),
    hasGoogleError: googleMutation.isError,
    setEmail,
    setPassword,
    handleSubmit,
    handleSwitchMode,
    handleGoogle,
  };
};
