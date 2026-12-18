import type { DayGroup } from '../utils/groupPlacesByDay.ts';
import type { MapPin } from './mapPin.ts';
import type { PlaceDetails } from './placeDetails.ts';
import type { PlaceMove } from './placeMove.ts';

export type PlacesStatus = 'loading' | 'error' | 'empty' | 'ready';

export interface TripPlacesValue {
  days: DayGroup[];
  settledDays: DayGroup[];
  pins: MapPin[];
  status: PlacesStatus;
  selectedPlaceId: string | null;
  selectPlace: (id: string) => void;
  addPlace: (details: PlaceDetails, day: number) => Promise<void>;
  isDragging: boolean;
  isSaving: boolean;
  moveError: unknown;
  previewMove: (move: PlaceMove) => void;
  commitMove: (move: PlaceMove | null) => Promise<void>;
  cancelMove: () => void;
}
