'use client';

import { PrimaryButton } from '../components/ui/index.ts';

interface ErrorPageProps {
  retry: () => void;
}

const ErrorPage = ({ retry }: ErrorPageProps) => (
  <main>
    <h1>Something went wrong</h1>
    <PrimaryButton text="Try again" onClick={retry} />
  </main>
);

export default ErrorPage;
