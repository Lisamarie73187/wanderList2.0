import type { Tables } from './database.ts';

export type Place = Tables<'places'>;

export type NumberedPlace = Place & { number: number };
