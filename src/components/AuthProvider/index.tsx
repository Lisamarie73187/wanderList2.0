'use client';

import type { ReactNode } from 'react';
import { useAuthSession } from '../../hooks/useAuthSession.ts';
import { useResetCacheOnUserChange } from '../../hooks/useResetCacheOnUserChange.ts';
import { SessionContext } from './context.ts';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const { session, isLoading, error } = useAuthSession();
  useResetCacheOnUserChange(session?.userId ?? null, isLoading);

  return (
    <SessionContext value={{ session, isLoading, error }}>
      {children}
    </SessionContext>
  );
};
