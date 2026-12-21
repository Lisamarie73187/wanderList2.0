'use client';

import { useSession } from '../../hooks/useSession.ts';
import { useSignOut } from '../../hooks/useSignOut.ts';
import { Link, SecondaryButton } from '../ui/index.ts';
import { LOGIN_PATH, LOGIN_TEXT, SIGN_OUT_TEXT } from './constants.ts';
import { GuestActions } from './GuestActions/index.tsx';

export const AuthLink = () => {
  const { session, isLoading } = useSession();
  const { signOut, isSigningOut } = useSignOut();

  if (isLoading) {
    return null;
  }
  if (!session) {
    return <Link text={LOGIN_TEXT} href={LOGIN_PATH} isButton />;
  }
  if (session.isGuest) {
    return <GuestActions />;
  }

  return (
    <SecondaryButton
      text={SIGN_OUT_TEXT}
      size="sm"
      onClick={() => signOut()}
      isLoading={isSigningOut}
    />
  );
};
