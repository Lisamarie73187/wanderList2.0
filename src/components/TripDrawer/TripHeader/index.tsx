import { formatTripDates } from '../../../utils/formatTripDates.ts';
import {
  Body,
  CalendarIcon,
  Card,
  HorizontalContainer,
  VerticalContainer,
} from '../../ui/index.ts';
import './TripHeader.css';

interface TripHeaderProps {
  name: string;
  startDate: string;
  endDate: string;
}

export const TripHeader = ({ name, startDate, endDate }: TripHeaderProps) => (
  <header className="trip-header">
    <div className="trip-header__banner" aria-hidden="true" />
    <Card size="lg">
      <VerticalContainer>
        <h2 className="trip-header__name">{name}</h2>
        <HorizontalContainer>
          <CalendarIcon />
          <Body text={formatTripDates(startDate, endDate)} />
        </HorizontalContainer>
      </VerticalContainer>
    </Card>
  </header>
);
