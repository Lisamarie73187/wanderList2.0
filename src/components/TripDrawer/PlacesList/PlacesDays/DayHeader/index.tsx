import { formatDayDate } from '../../../../../utils/formatDayDate.ts';
import { formatStopCount } from '../../../../../utils/formatStopCount.ts';
import {
  Body,
  HorizontalContainer,
  SectionHeading,
  SpaceBetweenContainer,
} from '../../../../ui/index.ts';

interface DayHeaderProps {
  day: number;
  colorIndex: number;
  startDate: string;
  stopCount: number;
}

export const DayHeader = ({
  day,
  colorIndex,
  startDate,
  stopCount,
}: DayHeaderProps) => {
  const date = formatDayDate(startDate, day);

  return (
    <SpaceBetweenContainer>
      <HorizontalContainer gap="lg">
        <SectionHeading
          text={`Day ${day}`}
          id={`day-${day}-title`}
          colorIndex={colorIndex}
        />
        <Body text={date} isMuted />
      </HorizontalContainer>
      <Body text={formatStopCount(stopCount)} isMuted />
    </SpaceBetweenContainer>
  );
};
