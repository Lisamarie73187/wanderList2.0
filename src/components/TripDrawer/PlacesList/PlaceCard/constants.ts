import type { SelectOption } from '../../../ui/index.ts';

export const IMAGE_WIDTH = 640;
export const IMAGE_HEIGHT = 360;
export const PHOTO_PATH = (googlePlaceId: string): string =>
  `/api/places/${googlePlaceId}/photo`;

export const META_SEPARATOR = ' · ';

export const RATING_OPTIONS: SelectOption[] = [
  { value: '1', label: '1 star' },
  { value: '2', label: '2 stars' },
  { value: '3', label: '3 stars' },
  { value: '4', label: '4 stars' },
  { value: '5', label: '5 stars' },
];
