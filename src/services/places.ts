import type { Place } from '../types/place.ts';
import { getSupabase } from './supabase.ts';

const TABLE = 'places';

export const getPlaces = async (tripId: string): Promise<Place[]> => {
  const { data, error } = await getSupabase()
    .from(TABLE)
    .select()
    .eq('trip_id', tripId)
    .order('day', { ascending: true })
    .order('order_index', { ascending: true });

  if (error) {
    throw error;
  }

  return data;
};
