'use client';

import { DndContext, DragOverlay } from '@dnd-kit/core';
import type { ReactNode } from 'react';
import { PlaceCard } from '../../PlaceCard/index.tsx';
import { NewDayDropZone } from '../NewDayDropZone/index.tsx';
import { DRAG_INSTRUCTIONS, DRAG_INSTRUCTIONS_ID } from './constants.ts';
import { useDayDrag } from './useDayDrag.ts';
import './DayDragArea.css';

interface DayDragAreaProps {
  children: ReactNode;
}

const ignoreSelection = () => undefined;

export const DayDragArea = ({ children }: DayDragAreaProps) => {
  const {
    sensors,
    collisionDetection,
    announcements,
    activePosition,
    nextDay,
    isDragging,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    handleDragCancel,
  } = useDayDrag();

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisionDetection}
      accessibility={{
        announcements,
        screenReaderInstructions: { draggable: DRAG_INSTRUCTIONS },
      }}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <p id={DRAG_INSTRUCTIONS_ID} className="day-drag-area__instructions">
        {DRAG_INSTRUCTIONS}
      </p>
      {children}
      <NewDayDropZone day={nextDay} isVisible={isDragging} />
      <DragOverlay>
        {activePosition && (
          <PlaceCard
            place={activePosition.place}
            colorIndex={activePosition.colorIndex}
            isSelected={false}
            onSelect={ignoreSelection}
            onOpenDetails={ignoreSelection}
          />
        )}
      </DragOverlay>
    </DndContext>
  );
};
