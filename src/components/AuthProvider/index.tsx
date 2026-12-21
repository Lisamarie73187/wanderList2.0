'use client';

import type { ReactNode } from 'react';
import { useAuthSession } from '../../hooks/useAuthSession.ts';
import { SessionContext } from './context.ts';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const { session, isLoading, error } = useAuthSession();

  return (
    <SessionContext value={{ session, isLoading, error }}>
      {children}
    </SessionContext>
  );
};
