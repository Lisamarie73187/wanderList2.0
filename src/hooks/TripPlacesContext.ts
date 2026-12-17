import { createContext } from 'react';
import type { TripPlacesValue } from '../types/tripPlaces.ts';

export const TripPlacesContext = createContext<TripPlacesValue | null>(null);
