import type { Place } from '../types/place.ts';
import type { PlaceDetails } from '../types/placeDetails.ts';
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

export const updatePlacePositions = async (places: Place[]): Promise<void> => {
  const { error } = await getSupabase()
    .from(TABLE)
    .upsert(places, { onConflict: 'id' });

  if (error) {
    throw error;
  }
};

export interface CreatePlaceInput {
  tripId: string;
  details: PlaceDetails;
  day: number;
  orderIndex: number;
}

export const createPlace = async ({
  tripId,
  details,
  day,
  orderIndex,
}: CreatePlaceInput): Promise<Place> => {
  const { data, error } = await getSupabase()
    .from(TABLE)
    .insert({
      ...details,
      trip_id: tripId,
      day,
      order_index: orderIndex,
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
};
