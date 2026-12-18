import { useState } from 'react';
import { useTripPlaces } from '../../../../hooks/useTripPlaces.ts';
import type { NumberedPlace } from '../../../../types/place.ts';

export const useTravelDetails = (place: NumberedPlace) => {
  const { savePlaceFields, isEditing, editFailure, clearEditFailure } =
    useTripPlaces();
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState(place.notes ?? '');

  const handleOpen = () => {
    clearEditFailure();
    setDraft(place.notes ?? '');
    setIsOpen(true);
  };

  const handleCancel = () => setIsOpen(false);

  const handleSave = async () => {
    const wasSaved = await savePlaceFields(place.id, {
      notes: draft.trim() || null,
    });

    if (wasSaved) {
      setIsOpen(false);
    }
  };

  return {
    isOpen,
    draft,
    setDraft,
    isSaving: isEditing,
    hasError: editFailure === 'save',
    handleOpen,
    handleCancel,
    handleSave,
  };
};
