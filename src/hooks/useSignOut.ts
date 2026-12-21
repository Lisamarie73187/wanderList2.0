import { useMutation } from '@tanstack/react-query';
import { signOut } from '../services/auth.ts';

export const useSignOut = () => {
  const signOutMutation = useMutation({ mutationFn: signOut });

  return {
    signOut: signOutMutation.mutate,
    isSigningOut: signOutMutation.isPending,
    signOutError: signOutMutation.error,
  };
};
