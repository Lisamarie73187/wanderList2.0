import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useTripPlaces } from '../../hooks/useTripPlaces.ts';
import { fetchPlaceDetails } from '../../services/placeDetails.ts';
import type { PlaceSuggestion } from '../../types/placeSuggestion.ts';
import { getPinsCenter } from '../../utils/getPinsCenter.ts';
import type { PickedPlace } from './types.ts';

const FIRST_DAY = 1;

export const useAddPlace = () => {
  const { days, pins, addPlace } = useTripPlaces();
  const [pickedPlace, setPickedPlace] = useState<PickedPlace | null>(null);
  const saveMutation = useMutation({
    mutationFn: async ({
      picked,
      day,
    }: {
      picked: PickedPlace;
      day: number;
    }) => {
      const details = await fetchPlaceDetails(
        picked.suggestion.googlePlaceId,
        picked.sessionToken,
      );

      await addPlace(details, day);
    },
    onSuccess: () => setPickedPlace(null),
  });

  const lastDay = days.at(-1)?.day ?? 0;
  const nextDay = lastDay + 1;
  const dayOptions = [
    ...days.map(({ day }) => ({ value: String(day), label: `Day ${day}` })),
    { value: String(nextDay), label: `Day ${nextDay} (new)` },
  ];
  const suggestion = pickedPlace?.suggestion ?? null;
  const isAlreadyAdded = days.some(({ places }) =>
    places.some(({ google_place_id: id }) => id === suggestion?.googlePlaceId),
  );

  const handlePick = (picked: PlaceSuggestion, sessionToken: string) => {
    saveMutation.reset();
    setPickedPlace({ suggestion: picked, sessionToken });
  };

  const handleClose = () => {
    saveMutation.reset();
    setPickedPlace(null);
  };

  const handleConfirm = (day: string) => {
    if (pickedPlace) {
      saveMutation.mutate({ picked: pickedPlace, day: Number(day) });
    }
  };

  return {
    bias: getPinsCenter(pins),
    suggestion,
    dayOptions,
    defaultDay: String(Math.max(lastDay, FIRST_DAY)),
    isAlreadyAdded,
    isSaving: saveMutation.isPending,
    hasError: saveMutation.isError,
    handlePick,
    handleClose,
    handleConfirm,
  };
};
