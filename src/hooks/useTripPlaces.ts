import { useContext } from 'react';
import type { TripPlacesValue } from '../types/tripPlaces.ts';
import { TripPlacesContext } from './TripPlacesContext.ts';

export const useTripPlaces = (): TripPlacesValue => {
  const value = useContext(TripPlacesContext);

  if (!value) {
    throw new Error('useTripPlaces must be used inside a TripPlacesProvider.');
  }

  return value;
};
