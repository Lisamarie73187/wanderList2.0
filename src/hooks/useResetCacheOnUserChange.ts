import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';

const NOT_LOADED = Symbol('not-loaded');

export const useResetCacheOnUserChange = (
  userId: string | null,
  isLoading: boolean,
) => {
  const queryClient = useQueryClient();
  const previousUserId = useRef<string | null | typeof NOT_LOADED>(NOT_LOADED);

  useEffect(() => {
    if (isLoading) {
      return;
    }
    if (
      previousUserId.current !== NOT_LOADED &&
      previousUserId.current !== userId
    ) {
      queryClient.resetQueries();
    }
    previousUserId.current = userId;
  }, [queryClient, userId, isLoading]);
};
