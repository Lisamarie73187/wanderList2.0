import { Fragment } from 'react';
import { useTripPlaces } from '../../../../../hooks/useTripPlaces.ts';
import type { DriveLeg } from '../../../../../types/driveLeg.ts';
import type { DayGroup } from '../../../../../utils/groupPlacesByDay.ts';
import { PlaceCard } from '../../PlaceCard/index.tsx';
import { DriveLegItem } from './DriveLegItem/index.tsx';
import './DayPlaces.css';

interface DayPlacesProps {
  day: DayGroup;
  legs: (DriveLeg | null)[];
}

export const DayPlaces = ({ day, legs }: DayPlacesProps) => {
  const { selectedPlaceId, selectPlace } = useTripPlaces();
  const stops = day.places.map((place, index) => ({
    place,
    legToNext: legs[index] ?? null,
  }));

  return (
    <ul className="day-places">
      {stops.map(({ place, legToNext }) => (
        <Fragment key={place.id}>
          <PlaceCard
            place={place}
            colorIndex={day.colorIndex}
            isSelected={place.id === selectedPlaceId}
            onSelect={() => selectPlace(place.id)}
          />
          <DriveLegItem leg={legToNext} />
        </Fragment>
      ))}
    </ul>
  );
};
