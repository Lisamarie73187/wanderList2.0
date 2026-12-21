import { useRouter } from 'next/navigation';
import type { LoginMode } from '../LoginForm/constants.ts';

const HOME_PATH = '/';

export const useSaveAccountModal = (onClose: () => void) => {
  const router = useRouter();

  const afterSignedIn: Record<LoginMode, () => void> = {
    signUp: () => undefined,
    signIn: () => router.push(HOME_PATH),
  };

  const handleSignedIn = (mode: LoginMode) => {
    onClose();
    afterSignedIn[mode]();
  };

  return { handleSignedIn };
};
