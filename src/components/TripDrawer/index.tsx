'use client';

import { useDisclosure } from '../../hooks/useDisclosure.ts';
import { useSession } from '../../hooks/useSession.ts';
import { useTrip } from '../../hooks/useTrip.ts';
import { AddPlace } from '../AddPlace/index.tsx';
import { SaveAccountModal } from '../SaveAccountModal/index.tsx';
import { SaveTripBanner } from '../SaveTripBanner/index.tsx';
import { ErrorMessage, Skeleton } from '../ui/index.ts';
import { PlaceDetailsSheet } from './PlaceDetailsSheet/index.tsx';
import { PlacesList } from './PlacesList/index.tsx';
import { TripHeader } from './TripHeader/index.tsx';

interface TripDrawerProps {
  tripId: string;
}

export const TripDrawer = ({ tripId }: TripDrawerProps) => {
  const { trip, isLoading, error } = useTrip(tripId);
  const { session } = useSession();
  const { isOpen, open, close } = useDisclosure();
  const isGuest = session?.isGuest ?? false;

  if (isLoading) {
    return <Skeleton size="card" />;
  }
  if (error || !trip) {
    return (
      <ErrorMessage type="error" message="This trip couldn’t be loaded." />
    );
  }

  return (
    <>
      <TripHeader trip={trip} isGuest={isGuest} onSaveTrip={open} />
      {isGuest && <SaveTripBanner onSave={open} />}
      <AddPlace />
      <PlacesList startDate={trip.startDate} />
      <PlaceDetailsSheet startDate={trip.startDate} />
      <SaveAccountModal isOpen={isOpen} onClose={close} />
    </>
  );
};
