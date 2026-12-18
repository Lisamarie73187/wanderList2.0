import type { Place } from './place.ts';

export type PlaceUserFields = Pick<
  Place,
  'notes' | 'appointments' | 'long_description' | 'menu_url'
>;
