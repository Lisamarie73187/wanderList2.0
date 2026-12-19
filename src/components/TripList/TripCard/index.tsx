import NextLink from 'next/link';
import { getTripPath } from '../../../utils/getTripPath.ts';
import { formatTripDates } from '../../../utils/formatTripDates.ts';
import {
  Body,
  CalendarIcon,
  Card,
  CardHeading,
  HorizontalContainer,
  VerticalContainer,
} from '../../ui/index.ts';
import './TripCard.css';

export interface TripCardProps {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
}

export const TripCard = ({ id, name, startDate, endDate }: TripCardProps) => {
  const href = getTripPath(id);

  return (
    <li>
      <NextLink className="trip-card__link" href={href}>
        <Card>
          <VerticalContainer>
            <CardHeading text={name} />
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
