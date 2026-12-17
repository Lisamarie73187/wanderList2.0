import { useDriveLegs } from '../../../../hooks/useDriveLegs.ts';
import type { DriveLeg } from '../../../../types/driveLeg.ts';
import type { DayGroup } from '../../../../utils/groupPlacesByDay.ts';
import { Section } from '../../../ui/index.ts';
import { DayHeader } from './DayHeader/index.tsx';
import { DayPlaces } from './DayPlaces/index.tsx';
import { DriveLegsNotice } from './DriveLegsNotice/index.tsx';

const NO_LEGS: (DriveLeg | null)[] = [];

export interface PlacesDaysProps {
  days: DayGroup[];
  startDate: string;
}

export const PlacesDays = ({ days, startDate }: PlacesDaysProps) => {
  const { legsByDay, hasError } = useDriveLegs(days);
  const dayViews = days.map((day) => ({
    day,
    legs: legsByDay[day.day] ?? NO_LEGS,
  }));

  return (
    <>
      <DriveLegsNotice hasError={hasError} />
      {dayViews.map(({ day, legs }) => (
        <Section key={day.day} labelledBy={`day-${day.day}-title`}>
          <DayHeader
            day={day.day}
            colorIndex={day.colorIndex}
            startDate={startDate}
            stopCount={day.places.length}
          />
          <DayPlaces day={day} legs={legs} />
        </Section>
      ))}
    </>
  );
};
