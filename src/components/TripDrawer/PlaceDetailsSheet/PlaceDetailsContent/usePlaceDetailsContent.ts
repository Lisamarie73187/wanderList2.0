import { useEffect, useId, useRef } from 'react';
import { useTripPlaces } from '../../../../hooks/useTripPlaces.ts';
import type { NumberedPlace } from '../../../../types/place.ts';
import { getDetailsTriggerId } from '../../../../utils/getDetailsTriggerId.ts';
import { getPlacePhotoSrc } from '../../../../utils/getPlacePhotoSrc.ts';
import { useSheetDismiss } from './useSheetDismiss.ts';

export const usePlaceDetailsContent = (place: NumberedPlace) => {
  const { closeDetails, deletePlace, isEditing, editFailure } = useTripPlaces();
  const sheetRef = useRef<HTMLElement>(null);
  const handleRef = useRef<HTMLElement>(null);
  const { isClosing, requestClose } = useSheetDismiss(
    sheetRef,
    handleRef,
    closeDetails,
  );
  const titleId = useId();

  useEffect(() => {
    sheetRef.current?.focus();

    return () =>
      document.getElementById(getDetailsTriggerId(place.id))?.focus();
  }, [place.id]);

  useEffect(() => {
    const sheet = sheetRef.current;
    const siblings = Array.from(sheet?.parentElement?.children ?? []).filter(
      (element) => element !== sheet && !element.hasAttribute('inert'),
    );

    siblings.forEach((element) => element.setAttribute('inert', ''));

    return () =>
      siblings.forEach((element) => element.removeAttribute('inert'));
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      const isInsideSheet = sheetRef.current?.contains(
        event.target as Node | null,
      );

      if (event.key === 'Escape' && isInsideSheet) {
        requestClose();
      }
    };

    document.addEventListener('keydown', closeOnEscape);

    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [requestClose]);

  const handleDelete = () => {
    deletePlace(place.id);
  };

  return {
    sheetRef,
    handleRef,
    titleId,
    photoSrc: getPlacePhotoSrc(place),
    isClosing,
    isEditing,
    hasDeleteError: editFailure === 'delete',
    requestClose,
    handleDelete,
  };
};
