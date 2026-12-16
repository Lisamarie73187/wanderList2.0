import { useTripPlaces } from '../../../../hooks/useTripPlaces.ts';
import type { DayGroup } from '../../../../utils/groupPlacesByDay.ts';
import { Section, SectionHeading } from '../../../ui/index.ts';
import { PlaceCard } from '../PlaceCard/index.tsx';
import './PlacesDays.css';

export interface PlacesDaysProps {
  days: DayGroup[];
}

export const PlacesDays = ({ days }: PlacesDaysProps) => {
  const { selectedPlaceId, selectPlace } = useTripPlaces();

  return (
    <>
      {days.map(({ day, colorIndex, places }) => (
        <Section key={day} labelledBy={`day-${day}-title`}>
          <SectionHeading text={`Day ${day}`} id={`day-${day}-title`} />
          <ul className="places-days">
            {places.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                colorIndex={colorIndex}
                isSelected={place.id === selectedPlaceId}
                onSelect={() => selectPlace(place.id)}
              />
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
};
