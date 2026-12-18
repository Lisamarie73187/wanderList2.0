export const NEW_DAY_DROP_ID = 'new-day';
export const DAY_DROP_PREFIX = 'day-';
export const POINTER_ACTIVATION_DISTANCE = 4;
export const DRAG_INSTRUCTIONS_ID = 'place-drag-instructions';
export const DRAG_INSTRUCTIONS =
  'To pick up a place, press space or enter. Use the arrow keys to move it within a day or into another day. Press space or enter again to drop it, or escape to cancel.';

export const getDayDropId = (day: number): string => `${DAY_DROP_PREFIX}${day}`;
