'use client';

import { useSession } from '../../hooks/useSession.ts';
import {
  ActionButton,
  Body,
  ErrorMessage,
  Input,
  Link,
  PrimaryButton,
  SecondaryButton,
  VerticalContainer,
} from '../ui/index.ts';
import {
  FORGOT_PASSWORD_PATH,
  EMAIL_TAKEN_MESSAGE,
  GOOGLE_FAILURE_MESSAGE,
  GOOGLE_TEXT,
  GUEST_SIGN_IN_WARNING,
  LOGIN_COPY,
  type LoginMode,
} from './constants.ts';
import './LoginForm.css';
import { useLoginForm } from './useLoginForm.ts';

export interface LoginFormProps {
  onSignedIn: (mode: LoginMode) => void;
  initialMode?: LoginMode;
}

export const LoginForm = ({
  onSignedIn,
  initialMode = 'signIn',
}: LoginFormProps) => {
  const { session } = useSession();
  const isGuest = session?.isGuest ?? false;
  const {
    mode,
    email,
    password,
    errors,
    isSubmitting,
    isGoogleLoading,
    hasPasswordError,
    isEmailTaken,
    hasGoogleError,
    setEmail,
    setPassword,
    handleSubmit,
    handleSwitchMode,
    handleGoogle,
  } = useLoginForm(onSignedIn, isGuest, initialMode);
  const copy = LOGIN_COPY[mode];
  const shouldWarn = isGuest && mode === 'signIn';
  const passwordFailureMessage = isEmailTaken
    ? EMAIL_TAKEN_MESSAGE
    : copy.failureMessage;

  return (
    <VerticalContainer>
      <SecondaryButton
        text={GOOGLE_TEXT}
        onClick={handleGoogle}
        isLoading={isGoogleLoading}
      />
      {hasGoogleError && (
        <ErrorMessage type="error" message={GOOGLE_FAILURE_MESSAGE} />
      )}
      <Body text="or use your email" isMuted />
      <form
        className="login-form"
        aria-label={copy.label}
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          handleSubmit();
        }}
      >
        <Input
          id="login-email"
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={setEmail}
          error={errors.email}
        />
        <Input
          id="login-password"
          label="Password"
          type="password"
          autoComplete={copy.passwordAutoComplete}
          value={password}
          onChange={setPassword}
          error={errors.password}
        />
        {copy.canResetPassword && (
          <Link text="Forgot password?" href={FORGOT_PASSWORD_PATH} />
        )}
        {hasPasswordError && (
          <ErrorMessage type="error" message={passwordFailureMessage} />
        )}
        <PrimaryButton
          text={copy.submitText}
          type="submit"
          isLoading={isSubmitting}
        />
      </form>
      {shouldWarn && (
        <ErrorMessage type="warning" message={GUEST_SIGN_IN_WARNING} />
      )}
      <ActionButton text={copy.switchText} onClick={handleSwitchMode} />
    </VerticalContainer>
  );
};
