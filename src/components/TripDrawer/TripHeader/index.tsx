'use client';

import type { Trip } from '../../../types/trip.ts';
import { TripForm } from '../../TripForm/index.tsx';
import { Card, type ActionMenuItem } from '../../ui/index.ts';
import { DELETE_LABEL, EDIT_LABEL } from './constants.ts';
import { DeleteTripModal } from './DeleteTripModal/index.tsx';
import './TripHeader.css';
import { TripSummary } from './TripSummary/index.tsx';
import { useTripHeader } from './useTripHeader.ts';

interface TripHeaderProps {
  trip: Trip;
}

export const TripHeader = ({ trip }: TripHeaderProps) => {
  const {
    isEditing,
    isConfirmingDelete,
    isDeleting,
    hasDeleteError,
    startEditing,
    stopEditing,
    openDelete,
    closeDelete,
    confirmDelete,
  } = useTripHeader(trip.id);

  const menuItems: ActionMenuItem[] = [
    { id: 'edit', label: EDIT_LABEL, onSelect: startEditing },
    { id: 'delete', label: DELETE_LABEL, onSelect: openDelete, isDanger: true },
  ];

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
