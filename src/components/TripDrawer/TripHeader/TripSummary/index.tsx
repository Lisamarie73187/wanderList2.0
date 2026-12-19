import type { Trip } from '../../../../types/trip.ts';
import { formatTripDates } from '../../../../utils/formatTripDates.ts';
import { formatTripDuration } from '../../../../utils/formatTripDuration.ts';
import {
  ActionMenu,
  Body,
  CalendarIcon,
  HorizontalContainer,
  Pill,
  SpaceBetweenContainer,
  VerticalContainer,
  type ActionMenuItem,
} from '../../../ui/index.ts';
import { MENU_LABEL } from '../constants.ts';

interface TripSummaryProps {
  trip: Trip;
  menuItems: ActionMenuItem[];
}

export const TripSummary = ({ trip, menuItems }: TripSummaryProps) => {
  const duration = formatTripDuration(trip.startDate, trip.endDate);

  return (
    <div className="trip-header__summary">
      <div className="trip-header__menu">
        <ActionMenu label={MENU_LABEL} items={menuItems} />
      </div>
      <VerticalContainer>
        <h2 className="trip-header__name">{trip.name}</h2>
        <SpaceBetweenContainer>
          <HorizontalContainer>
            <CalendarIcon />
            <Body text={formatTripDates(trip.startDate, trip.endDate)} />
          </HorizontalContainer>
          {duration && <Pill text={duration} />}
        </SpaceBetweenContainer>
      </VerticalContainer>
    </div>
  );
};
