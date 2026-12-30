import { formatDayDate } from '../../../../../utils/formatDayDate.ts';
import {
  Body,
  HorizontalContainer,
  SectionHeading,
} from '../../../../ui/index.ts';

interface DayHeaderProps {
  day: number;
  colorIndex: number;
  startDate: string;
}

export const DayHeader = ({ day, colorIndex, startDate }: DayHeaderProps) => (
  <HorizontalContainer gap="lg">
    <SectionHeading
      text={`Day ${day}`}
      id={`day-${day}-title`}
      colorIndex={colorIndex}
    />
    <Body text={formatDayDate(startDate, day)} isMuted />
  </HorizontalContainer>
);
