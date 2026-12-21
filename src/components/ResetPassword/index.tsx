'use client';

import { useSession } from '../../hooks/useSession.ts';
import { ResetPasswordForm } from '../ResetPasswordForm/index.tsx';
import {
  ErrorMessage,
  Link,
  Skeleton,
  VerticalContainer,
} from '../ui/index.ts';

const FORGOT_PASSWORD_PATH = '/forgot-password';
const EXPIRED_MESSAGE = 'This reset link has expired or was already used.';

export interface ResetPasswordProps {
  onDone: () => void;
}

export const ResetPassword = ({ onDone }: ResetPasswordProps) => {
  const { session, isLoading } = useSession();

  if (isLoading) {
    return <Skeleton size="card" />;
  }
  if (!session) {
    return (
      <VerticalContainer>
        <ErrorMessage type="warning" message={EXPIRED_MESSAGE} />
        <Link text="Request a new link" href={FORGOT_PASSWORD_PATH} />
      </VerticalContainer>
    );
  }

  return <ResetPasswordForm onDone={onDone} />;
};
