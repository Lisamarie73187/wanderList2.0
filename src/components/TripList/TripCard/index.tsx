import NextLink from 'next/link';
import { formatTripDates } from '../../../utils/formatTripDates.ts';
import {
  Body,
  CalendarIcon,
  Card,
  HorizontalContainer,
  VerticalContainer,
} from '../../ui/index.ts';
import { DASHBOARD_PATH, TRIP_QUERY_PARAM } from './constants.ts';
import './TripCard.css';

export interface TripCardProps {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
}

export const TripCard = ({ id, name, startDate, endDate }: TripCardProps) => {
  const href = `${DASHBOARD_PATH}?${TRIP_QUERY_PARAM}=${id}`;

  return (
    <li>
      <NextLink className="trip-card__link" href={href}>
        <Card>
          <VerticalContainer>
            <h3 className="trip-card__name">{name}</h3>
            <HorizontalContainer>
              <CalendarIcon />
              <Body text={formatTripDates(startDate, endDate)} isMuted />
            </HorizontalContainer>
          </VerticalContainer>
        </Card>
      </NextLink>
    </li>
  );
};
