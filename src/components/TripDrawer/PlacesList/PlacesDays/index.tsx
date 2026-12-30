import { useDriveLegs } from '../../../../hooks/useDriveLegs.ts';
import { useTripPlaces } from '../../../../hooks/useTripPlaces.ts';
import type { DriveLeg } from '../../../../types/driveLeg.ts';
import type { DayGroup } from '../../../../utils/groupPlacesByDay.ts';
import { Section, SpaceBetweenContainer } from '../../../ui/index.ts';
import { DayDragArea } from './DayDragArea/index.tsx';
import { DayHeader } from './DayHeader/index.tsx';
import { DayPlaces } from './DayPlaces/index.tsx';
import { DayPlanner } from './DayPlanner/index.tsx';
import { DriveLegsNotice } from './DriveLegsNotice/index.tsx';

const NO_LEGS: (DriveLeg | null)[] = [];

export interface PlacesDaysProps {
  days: DayGroup[];
  startDate: string;
}

export const PlacesDays = ({ days, startDate }: PlacesDaysProps) => {
  const { settledDays } = useTripPlaces();
  const { legsByDay, hasError } = useDriveLegs(settledDays);
  const dayViews = days.map((day, index) => ({
    day,
    hasDivider: index < days.length - 1,
    legs: legsByDay[day.day] ?? NO_LEGS,
  }));

  return (
    <DayDragArea>
      <DriveLegsNotice hasError={hasError} />
      {dayViews.map(({ day, legs, hasDivider }) => (
        <Section
          key={day.day}
          labelledBy={`day-${day.day}-title`}
          hasDivider={hasDivider}
        >
          <SpaceBetweenContainer>
            <DayHeader
              day={day.day}
              colorIndex={day.colorIndex}
              startDate={startDate}
            />
            <DayPlanner day={day} startDate={startDate} />
          </SpaceBetweenContainer>
          <DayPlaces day={day} legs={legs} />
        </Section>
      ))}
    </DayDragArea>
  );
};
