'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { TripForm } from '../../../components/TripForm/index.tsx';
import './page.css';

const NewTripPage = () => {
  const router = useRouter();

  const handleSaved = () => {
    router.push('/');
  };

  return (
    <main className="new-trip">
      <div className="new-trip__content">
        <Link className="new-trip__cancel" href="/">
          Cancel
        </Link>
        <h1 className="new-trip__title">New trip</h1>
        <TripForm onSaved={handleSaved} />
      </div>
    </main>
  );
};

export default NewTripPage;
