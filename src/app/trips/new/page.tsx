'use client';

import { useOpenTrip } from '../../../hooks/useOpenTrip.ts';
import { TripForm } from '../../../components/TripForm/index.tsx';
import { Link, PageWrapper } from '../../../components/ui/index.ts';
import './page.css';

const NewTripPage = () => {
  const { openTrip } = useOpenTrip();

  return (
    <PageWrapper background="background">
      <Link text="Cancel" href="/" />
      <h1 className="new-trip__title">New trip</h1>
      <TripForm onSaved={openTrip} />
    </PageWrapper>
  );
};

export default NewTripPage;
