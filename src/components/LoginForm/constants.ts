export type LoginMode = 'signIn' | 'signUp';

interface LoginCopy {
  label: string;
  submitText: string;
  switchText: string;
  switchTo: LoginMode;
  failureMessage: string;
  passwordAutoComplete: string;
}

export const MIN_PASSWORD_LENGTH = 6;

export const LOGIN_COPY: Record<LoginMode, LoginCopy> = {
  signIn: {
    label: 'Sign in',
    submitText: 'Sign in',
    switchText: 'New here? Create an account',
    switchTo: 'signUp',
    failureMessage: 'Incorrect email or password. Please try again.',
    passwordAutoComplete: 'current-password',
  },
  signUp: {
    label: 'Create account',
    submitText: 'Create account',
    switchText: 'Already have an account? Sign in',
    switchTo: 'signIn',
    failureMessage:
      'We couldn’t create that account. The email may already be in use.',
    passwordAutoComplete: 'new-password',
  },
};

export const GOOGLE_TEXT = 'Continue with Google';
export const GOOGLE_FAILURE_MESSAGE =
  'Google sign-in didn’t work. Please try again.';
export const EMAIL_ERROR = 'Enter a valid email address.';
export const PASSWORD_ERROR = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
