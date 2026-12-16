'use client';

import type { ReactNode } from 'react';
import { TripPlacesContext } from './TripPlacesContext.ts';
import { useTripPlacesState } from './useTripPlacesState.ts';

interface TripPlacesProviderProps {
  tripId: string;
  children: ReactNode;
}

export const TripPlacesProvider = ({
  tripId,
  children,
}: TripPlacesProviderProps) => {
  const value = useTripPlacesState(tripId);

  return <TripPlacesContext value={value}>{children}</TripPlacesContext>;
};
