'use client';

import { useRouter } from 'next/navigation';
import { ResetPassword } from '../../components/ResetPassword/index.tsx';
import { PageWrapper } from '../../components/ui/index.ts';
import './page.css';

const HOME_PATH = '/';

const ResetPasswordPage = () => {
  const router = useRouter();

  const handleDone = () => {
    router.push(HOME_PATH);
  };

  return (
    <PageWrapper>
      <h1 className="reset-password__title">Set a new password</h1>
      <ResetPassword onDone={handleDone} />
    </PageWrapper>
  );
};

export default ResetPasswordPage;
