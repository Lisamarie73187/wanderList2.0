import { useContext } from 'react';
import {
  TripPlacesContext,
  type TripPlacesValue,
} from '../components/TripPlaces/TripPlacesContext.ts';

export const useTripPlaces = (): TripPlacesValue => {
  const value = useContext(TripPlacesContext);

  if (!value) {
    throw new Error('useTripPlaces must be used inside a TripPlacesProvider.');
  }

  return value;
};
