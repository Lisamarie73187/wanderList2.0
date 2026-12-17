import { useState } from 'react';
import { useTripPlaces } from '../../hooks/useTripPlaces.ts';
import type { PlaceSuggestion } from '../../types/placeSuggestion.ts';
import { getPinsCenter } from '../../utils/getPinsCenter.ts';
import type { PickedPlace } from './types.ts';

const FIRST_DAY = 1;

export const useAddPlace = () => {
  const { days, pins } = useTripPlaces();
  const [pickedPlace, setPickedPlace] = useState<PickedPlace | null>(null);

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

  const handlePick = (picked: PlaceSuggestion, sessionToken: string) =>
    setPickedPlace({ suggestion: picked, sessionToken });

  const handleClose = () => setPickedPlace(null);

  return {
    bias: getPinsCenter(pins),
    suggestion,
    dayOptions,
    defaultDay: String(Math.max(lastDay, FIRST_DAY)),
    isAlreadyAdded,
    handlePick,
    handleClose,
  };
};
