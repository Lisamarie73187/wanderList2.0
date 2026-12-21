'use client';

import type { Trip } from '../../../types/trip.ts';
import { TripForm } from '../../TripForm/index.tsx';
import { Card } from '../../ui/index.ts';
import { DeleteTripModal } from './DeleteTripModal/index.tsx';
import './TripHeader.css';
import { TripSummary } from './TripSummary/index.tsx';
import { useTripHeader } from './useTripHeader.ts';

interface TripHeaderProps {
  trip: Trip;
  isGuest: boolean;
  onSaveTrip: () => void;
}

export const TripHeader = ({ trip, isGuest, onSaveTrip }: TripHeaderProps) => {
  const {
    isEditing,
    isConfirmingDelete,
    isDeleting,
    hasDeleteError,
    menuItems,
    stopEditing,
    closeDelete,
    confirmDelete,
  } = useTripHeader(trip.id, isGuest, onSaveTrip);

  return (
    <header className="trip-header">
      <div className="trip-header__banner" aria-hidden="true" />
      <Card size="lg">
        {isEditing ? (
          <TripForm trip={trip} onSaved={stopEditing} onCancel={stopEditing} />
        ) : (
          <TripSummary trip={trip} menuItems={menuItems} />
        )}
      </Card>
      <DeleteTripModal
        tripName={trip.name}
        isOpen={isConfirmingDelete}
        isDeleting={isDeleting}
        hasError={hasDeleteError}
        onConfirm={confirmDelete}
        onClose={closeDelete}
      />
    </header>
  );
};
