import type { Trip, TripDetails } from '../types/trip.ts';

const STORAGE_KEY = 'wanderlist.trips';
const TRIP_FIELDS = [
  'id',
  'name',
  'destination',
  'startDate',
  'endDate',
  'notes',
];

const isTrip = (value: unknown): value is Trip =>
  typeof value === 'object' &&
  value !== null &&
  TRIP_FIELDS.every((field) => typeof Reflect.get(value, field) === 'string');

export const getTrips = async (): Promise<Trip[]> => {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    return [];
  }

  const trips: unknown = JSON.parse(stored);

  if (!Array.isArray(trips) || !trips.every(isTrip)) {
    throw new Error('Stored trips are not in the expected format.');
  }

  return trips;
};

export const createTrip = async (details: TripDetails): Promise<Trip> => {
  const trips = await getTrips();
  const trip: Trip = { ...details, id: crypto.randomUUID() };

  localStorage.setItem(STORAGE_KEY, JSON.stringify([...trips, trip]));

  return trip;
};
