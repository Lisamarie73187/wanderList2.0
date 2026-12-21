export type LoginMode = 'signIn' | 'signUp';

interface LoginCopy {
  label: string;
  submitText: string;
  switchText: string;
  switchTo: LoginMode;
  failureMessage: string;
  passwordAutoComplete: string;
  canResetPassword: boolean;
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
    canResetPassword: true,
  },
  signUp: {
    label: 'Create account',
    submitText: 'Create account',
    switchText: 'Already have an account? Sign in',
    switchTo: 'signIn',
    failureMessage:
      'We couldn’t create that account. The email may already be in use.',
    passwordAutoComplete: 'new-password',
    canResetPassword: false,
  },
};

export const GUEST_SIGN_IN_WARNING =
  'Signing in to an existing account leaves the trips you made as a guest behind.';
export const EMAIL_TAKEN_MESSAGE =
  'That email already has an account. Try logging in instead.';
export const GOOGLE_TEXT = 'Continue with Google';
export const GOOGLE_FAILURE_MESSAGE =
  'Google sign-in didn’t work. Please try again.';
export const EMAIL_ERROR = 'Enter a valid email address.';
export const PASSWORD_ERROR = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
export const FORGOT_PASSWORD_PATH = '/forgot-password';
