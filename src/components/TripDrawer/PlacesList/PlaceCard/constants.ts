import type { SelectOption } from '../../../ui/index.ts';

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export const META_SEPARATOR = ' · ';

export const RATING_OPTIONS: SelectOption[] = [
  { value: '1', label: '1 star' },
  { value: '2', label: '2 stars' },
  { value: '3', label: '3 stars' },
  { value: '4', label: '4 stars' },
  { value: '5', label: '5 stars' },
];

export const CARD_CLASS = 'place-card';
export const SELECTED_CARD_CLASS = 'place-card place-card--selected';
