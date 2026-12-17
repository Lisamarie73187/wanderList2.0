import type { DayGroup } from '../utils/groupPlacesByDay.ts';
import type { MapPin } from './mapPin.ts';

export type PlacesStatus = 'loading' | 'error' | 'empty' | 'ready';

export interface TripPlacesValue {
  days: DayGroup[];
  pins: MapPin[];
  status: PlacesStatus;
  selectedPlaceId: string | null;
  selectPlace: (id: string) => void;
}
