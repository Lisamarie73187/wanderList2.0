import { useState } from 'react';
import {
  deletePlace,
  updatePlace,
  updatePlacePositions,
} from '../services/places.ts';
import type { Place } from '../types/place.ts';
import type { PlaceUserFields } from '../types/placeUserFields.ts';
import type { EditFailure } from '../types/tripPlaces.ts';
import { compactDays } from '../utils/compactDays.ts';
import { getChangedPlaces } from '../utils/getChangedPlaces.ts';

export const usePlaceEdits = (
  places: Place[],
  setPlaces: (places: Place[]) => void,
) => {
  const [isWorking, setIsWorking] = useState(false);
  const [editError, setEditError] = useState<unknown>(null);
  const [editFailure, setEditFailure] = useState<EditFailure | null>(null);

  const clearEditFailure = () => {
    setEditError(null);
    setEditFailure(null);
  };

  const run = async (
    failure: EditFailure,
    action: () => Promise<void>,
  ): Promise<boolean> => {
    clearEditFailure();
    setIsWorking(true);

    try {
      await action();

      return true;
    } catch (caught) {
      setEditError(caught);
      setEditFailure(failure);

      return false;
    } finally {
      setIsWorking(false);
    }
  };

  const savePlaceFields = (id: string, fields: Partial<PlaceUserFields>) =>
    run('save', async () => {
      const saved = await updatePlace(id, fields);

      setPlaces(places.map((place) => (place.id === id ? saved : place)));
    });

  const removePlace = async (id: string) => {
    const remaining = places.filter((place) => place.id !== id);
    const wasDeleted = await run('delete', async () => {
      await deletePlace(id);
      setPlaces(remaining);
    });

    if (!wasDeleted) {
      return false;
    }

    const compacted = compactDays(remaining);

    await run('renumber', async () => {
      await updatePlacePositions(getChangedPlaces(remaining, compacted));
      setPlaces(compacted);
    });

    return true;
  };

  return {
    isWorking,
    editError,
    editFailure,
    clearEditFailure,
    savePlaceFields,
    removePlace,
  };
};
