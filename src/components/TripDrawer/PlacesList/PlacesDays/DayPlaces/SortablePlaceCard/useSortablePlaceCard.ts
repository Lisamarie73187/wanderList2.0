import type { NumberedPlace } from '../../../../../../types/place.ts';
import type { KeyboardEvent, PointerEvent } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { DRAG_INSTRUCTIONS_ID } from '../../DayDragArea/constants.ts';

const ITEM_CLASS = 'sortable-place-card';
const DRAGGING_ITEM_CLASS = 'sortable-place-card sortable-place-card--dragging';
const itemClass: Record<'true' | 'false', string> = {
  true: DRAGGING_ITEM_CLASS,
  false: ITEM_CLASS,
};

export const useSortablePlaceCard = (
  place: NumberedPlace,
  isDisabled: boolean,
) => {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: place.id, disabled: isDisabled });

  const dragHandle = {
    label: `Drag ${place.name}, number ${place.number}`,
    describedBy: DRAG_INSTRUCTIONS_ID,
    isActive: attributes['aria-pressed'] === true,
    isDisabled,
    onPointerDown: (event: PointerEvent<HTMLButtonElement>) =>
      listeners?.onPointerDown?.(event),
    onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) =>
      listeners?.onKeyDown?.(event),
  };

  return {
    setNodeRef,
    dragHandle,
    className: itemClass[String(isDragging) as 'true' | 'false'],
    style: { transform: CSS.Transform.toString(transform), transition },
  };
};
