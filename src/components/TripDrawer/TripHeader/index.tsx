import { formatTripDuration } from '../../../utils/formatTripDuration.ts';
import { formatTripDates } from '../../../utils/formatTripDates.ts';
import {
  Body,
  CalendarIcon,
  Card,
  HorizontalContainer,
  Pill,
  SpaceBetweenContainer,
  VerticalContainer,
} from '../../ui/index.ts';
import './TripHeader.css';

interface TripHeaderProps {
  name: string;
  startDate: string;
  endDate: string;
}

export const TripHeader = ({ name, startDate, endDate }: TripHeaderProps) => {
  const duration = formatTripDuration(startDate, endDate);

  return (
    <header className="trip-header">
      <div className="trip-header__banner" aria-hidden="true" />
      <Card size="lg">
        <VerticalContainer>
          <h2 className="trip-header__name">{name}</h2>
          <SpaceBetweenContainer>
            <HorizontalContainer>
              <CalendarIcon />
              <Body text={formatTripDates(startDate, endDate)} />
            </HorizontalContainer>
            {duration && <Pill text={duration} />}
          </SpaceBetweenContainer>
        </VerticalContainer>
      </Card>
    </header>
  );
};
