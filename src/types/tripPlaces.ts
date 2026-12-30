import type { DayGroup } from '../utils/groupPlacesByDay.ts';
import type { DayPlanApplication } from './dayPlanAddition.ts';
import type { MapPin } from './mapPin.ts';
import type { NumberedPlace } from './place.ts';
import type { PlaceUserFields } from './placeUserFields.ts';
import type { PlaceDetails } from './placeDetails.ts';
import type { PlaceMove } from './placeMove.ts';

export type PlacesStatus = 'loading' | 'error' | 'empty' | 'ready';

export type EditFailure = 'save' | 'delete' | 'renumber';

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
  commitMove: (move: PlaceMove | null) => void;
  cancelMove: () => void;
  reorderDay: (day: number, orderedIds: string[]) => Promise<boolean>;
  applyDayPlan: (application: DayPlanApplication) => Promise<boolean>;
  detailsPlace: NumberedPlace | null;
  isEditing: boolean;
  editError: unknown;
  editFailure: EditFailure | null;
  clearEditFailure: () => void;
  openDetails: (id: string) => void;
  closeDetails: () => void;
  savePlaceFields: (
    id: string,
    fields: Partial<PlaceUserFields>,
  ) => Promise<boolean>;
  deletePlace: (id: string) => Promise<boolean>;
}
