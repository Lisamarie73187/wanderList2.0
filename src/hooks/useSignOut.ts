import { useMutation, useQueryClient } from '@tanstack/react-query';
import { signOut } from '../services/auth.ts';

export const useSignOut = () => {
  const queryClient = useQueryClient();
  const signOutMutation = useMutation({
    mutationFn: signOut,
    onSuccess: () => queryClient.clear(),
  });

  return {
    signOut: signOutMutation.mutate,
    isSigningOut: signOutMutation.isPending,
    signOutError: signOutMutation.error,
  };
};
