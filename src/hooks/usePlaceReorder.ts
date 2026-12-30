import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { updatePlacePositions } from '../services/places.ts';
import type { Place } from '../types/place.ts';
import type { PlaceMove } from '../types/placeMove.ts';
import { applyDayOrder } from '../utils/applyDayOrder.ts';
import { compactDays } from '../utils/compactDays.ts';
import { getChangedPlaces } from '../utils/getChangedPlaces.ts';
import { movePlace } from '../utils/movePlace.ts';

interface ReorderVariables {
  reordered: Place[];
  changedPlaces: Place[];
}

export const usePlaceReorder = (
  places: Place[],
  setPlaces: (places: Place[]) => void,
) => {
  const [draftPlaces, setDraftPlaces] = useState<Place[] | null>(null);

  const saveMutation = useMutation({
    mutationFn: ({ changedPlaces }: ReorderVariables) =>
      updatePlacePositions(changedPlaces),
    onMutate: ({ reordered }) => {
      setPlaces(reordered);

      return { previousPlaces: places };
    },
    onError: (_error, _variables, context) => {
      if (context) {
        setPlaces(context.previousPlaces);
      }
    },
  });

  const previewMove = (move: PlaceMove) =>
    setDraftPlaces((current) => movePlace(current ?? places, move));

  const cancelMove = () => setDraftPlaces(null);

  const saveOrder = async (reordered: Place[]): Promise<boolean> => {
    const changedPlaces = getChangedPlaces(places, reordered);

    if (changedPlaces.length === 0) {
      return true;
    }

    saveMutation.reset();

    return saveMutation
      .mutateAsync({ reordered, changedPlaces })
      .then(() => true)
      .catch(() => false);
  };

  const commitMove = (move: PlaceMove | null) => {
    const moved = move
      ? movePlace(draftPlaces ?? places, move)
      : (draftPlaces ?? places);

    setDraftPlaces(null);
    void saveOrder(compactDays(moved));
  };

  const reorderDay = (day: number, orderedIds: string[]) =>
    saveOrder(applyDayOrder(places, day, orderedIds));

  return {
    draftPlaces,
    isSaving: saveMutation.isPending,
    moveError: saveMutation.error,
    previewMove,
    commitMove,
    cancelMove,
    reorderDay,
  };
};
