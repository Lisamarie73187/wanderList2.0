'use client';

import { useTripPlaces } from '../../hooks/useTripPlaces.ts';
import { AddPlace } from '../AddPlace/index.tsx';
import { Map } from '../Map/index.tsx';

export const TripMap = () => {
  const { pins, selectedPlaceId, selectPlace } = useTripPlaces();

  return (
    <>
      <Map
        pins={pins}
        selectedPlaceId={selectedPlaceId}
        onSelectPin={selectPlace}
      />
      <AddPlace />
    </>
  );
};
