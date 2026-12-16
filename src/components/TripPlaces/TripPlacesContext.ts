import { createContext } from 'react';
import type { MapPin } from '../../types/mapPin.ts';
import type { DayGroup } from '../../utils/groupPlacesByDay.ts';

export type PlacesStatus = 'loading' | 'error' | 'empty' | 'ready';

export interface TripPlacesValue {
  days: DayGroup[];
  pins: MapPin[];
  status: PlacesStatus;
  selectedPlaceId: string | null;
  selectPlace: (id: string) => void;
}

export const TripPlacesContext = createContext<TripPlacesValue | null>(null);
