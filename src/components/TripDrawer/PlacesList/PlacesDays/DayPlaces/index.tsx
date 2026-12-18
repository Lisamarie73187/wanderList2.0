import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Fragment } from 'react';
import type { DriveLeg } from '../../../../../types/driveLeg.ts';
import type { DayGroup } from '../../../../../utils/groupPlacesByDay.ts';
import { DriveLegItem } from './DriveLegItem/index.tsx';
import { SortablePlaceCard } from './SortablePlaceCard/index.tsx';
import { useDayPlaces } from './useDayPlaces.ts';
import './DayPlaces.css';

interface DayPlacesProps {
  day: DayGroup;
  legs: (DriveLeg | null)[];
}

export const DayPlaces = ({ day, legs }: DayPlacesProps) => {
  const {
    setNodeRef,
    stops,
    placeIds,
    selectedPlaceId,
    selectPlace,
    openDetails,
    isSaving,
  } = useDayPlaces(day, legs);

  return (
    <SortableContext items={placeIds} strategy={verticalListSortingStrategy}>
      <ul ref={setNodeRef} className="day-places">
        {stops.map(({ place, legToNext }) => (
          <Fragment key={place.id}>
            <SortablePlaceCard
              place={place}
              colorIndex={day.colorIndex}
              isSelected={place.id === selectedPlaceId}
              isDisabled={isSaving}
              onSelect={() => selectPlace(place.id)}
              onOpenDetails={() => openDetails(place.id)}
            />
            <DriveLegItem leg={legToNext} />
          </Fragment>
        ))}
      </ul>
    </SortableContext>
  );
};
