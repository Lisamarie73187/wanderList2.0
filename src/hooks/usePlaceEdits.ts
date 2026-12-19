import { useMutation } from '@tanstack/react-query';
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

const EDIT_FAILURES: EditFailure[] = ['save', 'delete', 'renumber'];

interface SaveVariables {
  id: string;
  fields: Partial<PlaceUserFields>;
}

interface DeleteVariables {
  id: string;
  remaining: Place[];
}

interface RenumberVariables {
  remaining: Place[];
  compacted: Place[];
}

export const usePlaceEdits = (
  places: Place[],
  setPlaces: (places: Place[]) => void,
) => {
  const saveMutation = useMutation({
    mutationFn: ({ id, fields }: SaveVariables) => updatePlace(id, fields),
    onSuccess: (saved) =>
      setPlaces(places.map((place) => (place.id === saved.id ? saved : place))),
  });
  const deleteMutation = useMutation({
    mutationFn: ({ id }: DeleteVariables) => deletePlace(id),
    onSuccess: (_result, { remaining }) => setPlaces(remaining),
  });
  const renumberMutation = useMutation({
    mutationFn: ({ remaining, compacted }: RenumberVariables) =>
      updatePlacePositions(getChangedPlaces(remaining, compacted)),
    onSuccess: (_result, { compacted }) => setPlaces(compacted),
  });

  const mutations = {
    save: saveMutation,
    delete: deleteMutation,
    renumber: renumberMutation,
  };
  const editFailure =
    EDIT_FAILURES.find((failure) => mutations[failure].isError) ?? null;
  const editError = editFailure ? mutations[editFailure].error : null;
  const isWorking = EDIT_FAILURES.some(
    (failure) => mutations[failure].isPending,
  );

  const clearEditFailure = () => {
    saveMutation.reset();
    deleteMutation.reset();
    renumberMutation.reset();
  };

  const savePlaceFields = async (
    id: string,
    fields: Partial<PlaceUserFields>,
  ) => {
    clearEditFailure();

    try {
      await saveMutation.mutateAsync({ id, fields });

      return true;
    } catch {
      return false;
    }
  };

  const removePlace = async (id: string) => {
    const remaining = places.filter((place) => place.id !== id);

    clearEditFailure();

    try {
      await deleteMutation.mutateAsync({ id, remaining });
    } catch {
      return false;
    }

    try {
      await renumberMutation.mutateAsync({
        remaining,
        compacted: compactDays(remaining),
      });
    } catch {
      return true;
    }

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
