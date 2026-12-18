import { useState } from 'react';
import { updatePlacePositions } from '../services/places.ts';
import type { Place } from '../types/place.ts';
import type { PlaceMove } from '../types/placeMove.ts';
import { compactDays } from '../utils/compactDays.ts';
import { getChangedPlaces } from '../utils/getChangedPlaces.ts';
import { movePlace } from '../utils/movePlace.ts';

export const usePlaceReorder = (
  places: Place[],
  setPlaces: (places: Place[]) => void,
) => {
  const [draftPlaces, setDraftPlaces] = useState<Place[] | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [moveError, setMoveError] = useState<unknown>(null);

  const previewMove = (move: PlaceMove) =>
    setDraftPlaces((current) => movePlace(current ?? places, move));

  const cancelMove = () => setDraftPlaces(null);

  const commitMove = async (move: PlaceMove | null) => {
    const moved = move
      ? movePlace(draftPlaces ?? places, move)
      : (draftPlaces ?? places);
    const reordered = compactDays(moved);
    const changedPlaces = getChangedPlaces(places, reordered);

    setDraftPlaces(null);

    if (changedPlaces.length === 0) {
      return;
    }

    setMoveError(null);
    setIsSaving(true);
    setPlaces(reordered);

    try {
      await updatePlacePositions(changedPlaces);
    } catch (caught) {
      setPlaces(places);
      setMoveError(caught);
    } finally {
      setIsSaving(false);
    }
  };

  return {
    draftPlaces,
    isSaving,
    moveError,
    previewMove,
    commitMove,
    cancelMove,
  };
};
