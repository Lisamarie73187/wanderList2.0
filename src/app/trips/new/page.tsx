'use client';

import { useRouter } from 'next/navigation';
import { TripForm } from '../../../components/TripForm/index.tsx';
import { Link, PageWrapper } from '../../../components/ui/index.ts';
import './page.css';

const NewTripPage = () => {
  const router = useRouter();

  const handleSaved = () => {
    router.push('/');
  };

  return (
    <PageWrapper background="background">
      <Link text="Cancel" href="/" />
      <h1 className="new-trip__title">New trip</h1>
      <TripForm onSaved={handleSaved} />
    </PageWrapper>
  );
};

export default NewTripPage;
