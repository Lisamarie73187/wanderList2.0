'use client';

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
  GOOGLE_FAILURE_MESSAGE,
  GOOGLE_TEXT,
  LOGIN_COPY,
} from './constants.ts';
import './LoginForm.css';
import { useLoginForm } from './useLoginForm.ts';

export interface LoginFormProps {
  onSignedIn: () => void;
}

export const LoginForm = ({ onSignedIn }: LoginFormProps) => {
  const {
    mode,
    email,
    password,
    errors,
    isSubmitting,
    isGoogleLoading,
    hasPasswordError,
    hasGoogleError,
    setEmail,
    setPassword,
    handleSubmit,
    handleSwitchMode,
    handleGoogle,
  } = useLoginForm(onSignedIn);
  const copy = LOGIN_COPY[mode];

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
          <ErrorMessage type="error" message={copy.failureMessage} />
        )}
        <PrimaryButton
          text={copy.submitText}
          type="submit"
          isLoading={isSubmitting}
        />
      </form>
      <ActionButton text={copy.switchText} onClick={handleSwitchMode} />
    </VerticalContainer>
  );
};
