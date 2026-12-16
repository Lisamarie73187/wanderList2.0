'use client';

import { useTripPlaces } from '../../hooks/useTripPlaces.ts';
import { Map } from '../Map/index.tsx';

export const TripMap = () => {
  const { pins, selectedPlaceId, selectPlace } = useTripPlaces();

  return (
    <Map
      pins={pins}
      selectedPlaceId={selectedPlaceId}
      onSelectPin={selectPlace}
    />
  );
};
