import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useDeleteTrip } from '../../../hooks/useDeleteTrip.ts';
import type { ActionMenuItem } from '../../ui/index.ts';
import { DELETE_LABEL, EDIT_LABEL, SAVE_LABEL } from './constants.ts';

const HOME_PATH = '/';

export const useTripHeader = (
  tripId: string,
  isGuest: boolean,
  onSaveTrip: () => void,
) => {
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

  const saveItems: ActionMenuItem[] = isGuest
    ? [{ id: 'save', label: SAVE_LABEL, onSelect: onSaveTrip }]
    : [];
  const menuItems: ActionMenuItem[] = [
    ...saveItems,
    { id: 'edit', label: EDIT_LABEL, onSelect: startEditing },
    { id: 'delete', label: DELETE_LABEL, onSelect: openDelete, isDanger: true },
  ];

  return {
    isEditing,
    isConfirmingDelete,
    isDeleting,
    hasDeleteError: Boolean(deleteError),
    menuItems,
    startEditing,
    stopEditing,
    openDelete,
    closeDelete,
    confirmDelete,
  };
};
