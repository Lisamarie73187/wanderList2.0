import type { Trip, TripDetails } from '../types/trip.ts';
import { createSlug } from '../utils/createSlug.ts';
import { getSupabase } from './supabase.ts';

export const TABLE = 'trips';
export const COLUMNS = 'id, name, start_date, end_date';
const SLUG_SUFFIX_LENGTH = 4;
const UPDATE_BLOCKED_MESSAGE = 'No trip was updated';
const DELETE_BLOCKED_MESSAGE = 'No trip was deleted';

export interface TripRow {
  id: string;
  name: string;
  start_date: string | null;
  end_date: string | null;
}

export const toTrip = (row: TripRow): Trip => ({
  id: row.id,
  name: row.name,
  startDate: row.start_date ?? '',
  endDate: row.end_date ?? '',
});

const createUniqueSlug = (name: string): string => {
  const suffix = crypto.randomUUID().slice(0, SLUG_SUFFIX_LENGTH);

  return `${createSlug(name)}-${suffix}`;
};

export const getTrips = async (): Promise<Trip[]> => {
  const { data, error } = await getSupabase()
    .from(TABLE)
    .select(COLUMNS)
    .overrideTypes<TripRow[], { merge: false }>();

  if (error) {
    throw error;
  }

  return data.map(toTrip);
};

export const createTrip = async (details: TripDetails): Promise<Trip> => {
  const { data, error } = await getSupabase()
    .from(TABLE)
    .insert({
      name: details.name,
      slug: createUniqueSlug(details.name),
      start_date: details.startDate || null,
      end_date: details.endDate || null,
    })
    .select(COLUMNS)
    .single<TripRow>();

  if (error) {
    throw error;
  }

  return toTrip(data);
};

export const updateTrip = async (
  id: string,
  details: TripDetails,
): Promise<Trip> => {
  const { data, error } = await getSupabase()
    .from(TABLE)
    .update({
      name: details.name,
      start_date: details.startDate || null,
      end_date: details.endDate || null,
    })
    .eq('id', id)
    .select(COLUMNS)
    .maybeSingle<TripRow>();

  if (error) {
    throw error;
  }

  if (!data) {
    throw new Error(UPDATE_BLOCKED_MESSAGE);
  }

  return toTrip(data);
};

export const deleteTrip = async (id: string): Promise<void> => {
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
