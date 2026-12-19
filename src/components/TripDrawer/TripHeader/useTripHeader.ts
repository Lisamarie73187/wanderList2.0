import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useDeleteTrip } from '../../../hooks/useDeleteTrip.ts';

const HOME_PATH = '/';

export const useTripHeader = (tripId: string) => {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const { removeTrip, isDeleting, deleteError, resetDelete } = useDeleteTrip(
    tripId,
    () => router.push(HOME_PATH),
  );

  const startEditing = () => setIsEditing(true);
  const stopEditing = () => setIsEditing(false);
  const openDelete = () => setIsConfirmingDelete(true);
  const closeDelete = () => {
    setIsConfirmingDelete(false);
    resetDelete();
  };
  const confirmDelete = () => removeTrip();

  return {
    isEditing,
    isConfirmingDelete,
    isDeleting,
    hasDeleteError: Boolean(deleteError),
    startEditing,
    stopEditing,
    openDelete,
    closeDelete,
    confirmDelete,
  };
};
