import type { DayRoute } from '../../types/dayRoute.ts';
import type { MapPin } from '../../types/mapPin.ts';

export const PIN_CLASS = 'map-pin';
export const PIN_BUTTON_CLASS = 'map-pin__button';
export const SELECTED_PIN_CLASS = 'map-pin--selected';
export const NO_PINS: MapPin[] = [];
export const FIT_PADDING = { top: 90, right: 90, bottom: 60, left: 60 };
export const FIT_MAX_ZOOM = 14;
export const SELECTED_MIN_ZOOM = 4;
export const NO_ROUTES: DayRoute[] = [];
export const ROUTE_SOURCE_ID = 'day-routes';
export const ROUTE_LAYER_ID = 'day-routes-line';
export const ROUTE_LINE_WIDTH = 3;
export const ROUTE_LINE_OPACITY = 0.9;
export const ROUTE_LINE_DASH = [0.1, 2];
