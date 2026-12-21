'use client';

import { useRouter } from 'next/navigation';
import { LoginForm } from '../../components/LoginForm/index.tsx';
import { PageWrapper } from '../../components/ui/index.ts';
import './page.css';

const HOME_PATH = '/';

const LoginPage = () => {
  const router = useRouter();

  const handleSignedIn = () => {
    router.push(HOME_PATH);
  };

  return (
    <PageWrapper background="background">
      <h1 className="login__title">wanderlist.</h1>
      <LoginForm onSignedIn={handleSignedIn} />
    </PageWrapper>
  );
};

export default LoginPage;
