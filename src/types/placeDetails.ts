import type { TablesInsert } from './database.ts';

export type PlaceDetails = Required<
  Pick<
    TablesInsert<'places'>,
    | 'google_place_id'
    | 'name'
    | 'address'
    | 'lat'
    | 'lng'
    | 'rating'
    | 'review_count'
    | 'category'
    | 'phone'
    | 'website'
    | 'description'
    | 'hours'
  >
>;
