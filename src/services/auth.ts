import type { Session } from '@supabase/supabase-js';
import type { Credentials, UserSession } from '../types/session.ts';
import { getSupabase } from './supabase.ts';

const RESET_PASSWORD_PATH = '/reset-password';

const toUserSession = (session: Session | null): UserSession | null =>
  session ? { userId: session.user.id, email: session.user.email ?? '' } : null;

export const getSession = async (): Promise<UserSession | null> => {
  const { data, error } = await getSupabase().auth.getSession();

  if (error) {
    throw error;
  }

  return toUserSession(data.session);
};

export const onSessionChange = (
  onChange: (session: UserSession | null) => void,
): (() => void) => {
  const { data } = getSupabase().auth.onAuthStateChange((_event, session) => {
    onChange(toUserSession(session));
  });

  return () => data.subscription.unsubscribe();
};

export const signInWithPassword = async ({
  email,
  password,
}: Credentials): Promise<void> => {
  const { error } = await getSupabase().auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw error;
  }
};

export const signUpWithPassword = async ({
  email,
  password,
}: Credentials): Promise<void> => {
  const { data, error } = await getSupabase().auth.signUp({ email, password });

  if (error) {
    throw error;
  }

  if (!data.session) {
    throw new Error('Sign up did not start a session');
  }
};

export const signInWithGoogle = async (): Promise<void> => {
  const { error } = await getSupabase().auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: window.location.origin },
  });

  if (error) {
    throw error;
  }
};

export const requestPasswordReset = async (email: string): Promise<void> => {
  const { error } = await getSupabase().auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}${RESET_PASSWORD_PATH}`,
  });

  if (error) {
    throw error;
  }
};

export const updatePassword = async (password: string): Promise<void> => {
  const { error } = await getSupabase().auth.updateUser({ password });

  if (error) {
    throw error;
  }
};

export const signOut = async (): Promise<void> => {
  const { error } = await getSupabase().auth.signOut();

  if (error) {
    throw error;
  }
};
