import type { TripDetails } from '../../types/trip.ts';

export type TripFormErrors = Partial<Record<keyof TripDetails, string>>;
