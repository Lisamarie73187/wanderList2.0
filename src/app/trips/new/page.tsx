'use client';

import { useRouter } from 'next/navigation';
import { TripForm } from '../../../components/TripForm/index.tsx';
import { Link } from '../../../components/ui/index.ts';
import './page.css';

const NewTripPage = () => {
  const router = useRouter();

  const handleSaved = () => {
    router.push('/');
  };

  return (
    <main className="new-trip">
      <div className="new-trip__content">
        <Link text="Cancel" href="/" />
        <h1 className="new-trip__title">New trip</h1>
        <TripForm onSaved={handleSaved} />
      </div>
    </main>
  );
};

export default NewTripPage;
