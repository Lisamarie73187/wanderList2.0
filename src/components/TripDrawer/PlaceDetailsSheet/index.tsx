'use client';

import { useTripPlaces } from '../../../hooks/useTripPlaces.ts';
import { getTripDayWeekday } from '../../../utils/getTripDayWeekday.ts';
import { PlaceDetailsContent } from './PlaceDetailsContent/index.tsx';

interface PlaceDetailsSheetProps {
  startDate: string;
}

export const PlaceDetailsSheet = ({ startDate }: PlaceDetailsSheetProps) => {
  const { detailsPlace } = useTripPlaces();

  if (!detailsPlace) {
    return null;
  }

  return (
    <PlaceDetailsContent
      key={detailsPlace.id}
      place={detailsPlace}
      weekday={getTripDayWeekday(startDate, detailsPlace.day)}
    />
  );
};
