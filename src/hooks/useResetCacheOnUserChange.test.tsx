import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { useResetCacheOnUserChange } from './useResetCacheOnUserChange.ts';

const KEY = ['trips'];

const setup = (initial: { userId: string | null; isLoading: boolean }) => {
  const queryClient = new QueryClient();
  queryClient.setQueryData(KEY, ['cached']);
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  const view = renderHook(
    ({ userId, isLoading }) => useResetCacheOnUserChange(userId, isLoading),
    { wrapper, initialProps: initial },
  );

  return { queryClient, ...view };
};

describe('useResetCacheOnUserChange', () => {
  it('keeps the cache while the session is still loading', () => {
    const { queryClient, rerender } = setup({ userId: null, isLoading: true });

    rerender({ userId: 'a', isLoading: false });

    expect(queryClient.getQueryData(KEY)).toEqual(['cached']);
  });

  it('keeps the cache when the same user stays signed in', () => {
    const { queryClient, rerender } = setup({ userId: 'a', isLoading: false });

    rerender({ userId: 'a', isLoading: false });

    expect(queryClient.getQueryData(KEY)).toEqual(['cached']);
  });

  it('resets the cache when a different user signs in', () => {
    const { queryClient, rerender } = setup({ userId: 'a', isLoading: false });

    rerender({ userId: 'b', isLoading: false });

    expect(queryClient.getQueryData(KEY)).toBeUndefined();
  });

  it('resets the cache when someone signs in from signed out', () => {
    const { queryClient, rerender } = setup({ userId: null, isLoading: false });

    rerender({ userId: 'a', isLoading: false });

    expect(queryClient.getQueryData(KEY)).toBeUndefined();
  });
});
