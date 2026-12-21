import { ForgotPasswordForm } from '../../components/ForgotPasswordForm/index.tsx';
import { PageWrapper } from '../../components/ui/index.ts';
import './page.css';

const ForgotPasswordPage = () => (
  <PageWrapper>
    <h1 className="forgot-password__title">Forgot password</h1>
    <ForgotPasswordForm />
  </PageWrapper>
);

export default ForgotPasswordPage;
