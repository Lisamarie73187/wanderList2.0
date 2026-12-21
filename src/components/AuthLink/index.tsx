'use client';

import { useSession } from '../../hooks/useSession.ts';
import { useSignOut } from '../../hooks/useSignOut.ts';
import { Link, SecondaryButton } from '../ui/index.ts';

const LOGIN_PATH = '/login';

export const AuthLink = () => {
  const { session, isLoading } = useSession();
  const { signOut, isSigningOut } = useSignOut();

  if (isLoading) {
    return null;
  }
  if (!session) {
    return <Link text="Log in" href={LOGIN_PATH} isButton />;
  }

  return (
    <SecondaryButton
      text="Sign out"
      size="sm"
      onClick={() => signOut()}
      isLoading={isSigningOut}
    />
  );
};
