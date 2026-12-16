import type { Trip } from '../types/trip.ts';
import { getSupabase } from './supabase.ts';
import { COLUMNS, TABLE, toTrip, type TripRow } from './trips.ts';

export const getTrip = async (id: string): Promise<Trip> => {
  const { data, error } = await getSupabase()
    .from(TABLE)
    .select(COLUMNS)
    .eq('id', id)
    .single<TripRow>();

  if (error) {
    throw error;
  }

  return toTrip(data);
};
