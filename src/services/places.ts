import type { Place } from '../types/place.ts';
import type { PlaceDetails } from '../types/placeDetails.ts';
import type { PlaceUserFields } from '../types/placeUserFields.ts';
import { getSupabase } from './supabase.ts';

const TABLE = 'places';
const DELETE_BLOCKED_MESSAGE = 'No place was deleted';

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
  if (places.length === 0) {
    return;
  }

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

export const updatePlace = async (
  id: string,
  fields: Partial<PlaceUserFields>,
): Promise<Place> => {
  const { data, error } = await getSupabase()
    .from(TABLE)
    .update(fields)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
};

export const deletePlace = async (id: string): Promise<void> => {
  const { data, error } = await getSupabase()
    .from(TABLE)
    .delete()
    .eq('id', id)
    .select('id');

  if (error) {
    throw error;
  }

  if (data.length === 0) {
    throw new Error(DELETE_BLOCKED_MESSAGE);
  }
};
