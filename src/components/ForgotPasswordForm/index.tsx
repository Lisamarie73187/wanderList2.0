'use client';

import {
  Body,
  ErrorMessage,
  Input,
  Link,
  PrimaryButton,
  VerticalContainer,
} from '../ui/index.ts';
import { LOGIN_PATH, SEND_ERROR_MESSAGE, SENT_MESSAGE } from './constants.ts';
import './ForgotPasswordForm.css';
import { useForgotPasswordForm } from './useForgotPasswordForm.ts';

export const ForgotPasswordForm = () => {
  const {
    email,
    emailError,
    isSending,
    isSent,
    hasError,
    setEmail,
    handleSubmit,
  } = useForgotPasswordForm();

  if (isSent) {
    return (
      <VerticalContainer>
        <Body text={SENT_MESSAGE} />
        <Link text="Back to sign in" href={LOGIN_PATH} />
      </VerticalContainer>
    );
  }

  return (
    <VerticalContainer>
      <Body text="Enter your email and we’ll send you a link to reset your password." />
      <form
        className="forgot-password-form"
        aria-label="Forgot password"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          handleSubmit();
        }}
      >
        <Input
          id="forgot-email"
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={setEmail}
          error={emailError}
        />
        {hasError && <ErrorMessage type="error" message={SEND_ERROR_MESSAGE} />}
        <PrimaryButton
          text="Send reset link"
          type="submit"
          isLoading={isSending}
        />
      </form>
      <Link text="Back to sign in" href={LOGIN_PATH} />
    </VerticalContainer>
  );
};
