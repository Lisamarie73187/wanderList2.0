import type { PlaceCategory } from './placeCategory.ts';

export interface PreviewPin {
  id: string;
  name: string;
  category: PlaceCategory;
  lng: number;
  lat: number;
}
