import type { MapPin } from '../../types/mapPin.ts';

export const PIN_CLASS = 'map-pin';
export const PIN_BUTTON_CLASS = 'map-pin__button';
export const SELECTED_PIN_CLASS = 'map-pin--selected';
export const NO_PINS: MapPin[] = [];
export const IGNORE_SELECTION = () => undefined;
export const FIT_PADDING = { top: 90, right: 90, bottom: 60, left: 60 };
export const FIT_MAX_ZOOM = 14;
export const PIN_LABEL = (pin: MapPin): string =>
  `Day ${pin.day}, place ${pin.number}: ${pin.name}`;
