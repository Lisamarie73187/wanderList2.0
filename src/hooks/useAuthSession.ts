import { useEffect, useState } from 'react';
import { getSession, onSessionChange } from '../services/auth.ts';
import type { UserSession } from '../types/session.ts';

export const useAuthSession = () => {
  const [session, setSession] = useState<UserSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    let isCurrent = true;

    getSession()
      .then((current) => {
        if (isCurrent) {
          setSession(current);
        }
      })
      .catch((reason: unknown) => {
        if (isCurrent) {
          setError(reason);
        }
      })
      .finally(() => {
        if (isCurrent) {
          setIsLoading(false);
        }
      });

    const unsubscribe = onSessionChange((next) => {
      setSession(next);
      setIsLoading(false);
    });

    return () => {
      isCurrent = false;
      unsubscribe();
    };
  }, []);

  return { session, isLoading, error };
};
