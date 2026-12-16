import { formatTripDates } from '../../../utils/formatTripDates.ts';
import {
  Body,
  CalendarIcon,
  Card,
  HorizontalContainer,
  VerticalContainer,
} from '../../ui/index.ts';
import './TripCard.css';

export interface TripCardProps {
  name: string;
  startDate: string;
  endDate: string;
}

export const TripCard = ({ name, startDate, endDate }: TripCardProps) => (
  <li>
    <Card>
      <VerticalContainer>
        <h3 className="trip-card__name">{name}</h3>
        <HorizontalContainer>
          <CalendarIcon />
          <Body text={formatTripDates(startDate, endDate)} isMuted />
        </HorizontalContainer>
      </VerticalContainer>
    </Card>
  </li>
);
