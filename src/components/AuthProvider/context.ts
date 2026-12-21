import { createContext } from 'react';
import type { UserSession } from '../../types/session.ts';

export interface SessionState {
  session: UserSession | null;
  isLoading: boolean;
  error: unknown;
}

export const SessionContext = createContext<SessionState | null>(null);
