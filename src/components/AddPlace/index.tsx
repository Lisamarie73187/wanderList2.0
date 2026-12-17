'use client';

import { PlaceSearch } from '../PlaceSearch/index.tsx';
import { AddPlaceModal } from './AddPlaceModal/index.tsx';
import { useAddPlace } from './useAddPlace.ts';

export const AddPlace = () => {
  const {
    bias,
    suggestion,
    dayOptions,
    defaultDay,
    isAlreadyAdded,
    isSaving,
    hasError,
    handlePick,
    handleClose,
    handleConfirm,
  } = useAddPlace();

  return (
    <>
      <PlaceSearch bias={bias} onPick={handlePick} />
      <AddPlaceModal
        key={suggestion?.googlePlaceId ?? 'closed'}
        suggestion={suggestion}
        dayOptions={dayOptions}
        defaultDay={defaultDay}
        isAlreadyAdded={isAlreadyAdded}
        isSaving={isSaving}
        hasError={hasError}
        onConfirm={handleConfirm}
        onClose={handleClose}
      />
    </>
  );
};
