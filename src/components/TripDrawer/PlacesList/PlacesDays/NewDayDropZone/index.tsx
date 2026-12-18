'use client';

import { useDroppable } from '@dnd-kit/core';
import { Body } from '../../../../ui/index.ts';
import { NEW_DAY_DROP_ID } from '../DayDragArea/constants.ts';
import './NewDayDropZone.css';

interface NewDayDropZoneProps {
  day: number;
  isVisible: boolean;
}

const zoneClass: Record<'true' | 'false', string> = {
  true: 'new-day-drop-zone new-day-drop-zone--over',
  false: 'new-day-drop-zone',
};

export const NewDayDropZone = ({ day, isVisible }: NewDayDropZoneProps) => {
  const { setNodeRef, isOver } = useDroppable({ id: NEW_DAY_DROP_ID });

  if (!isVisible) {
    return null;
  }

  return (
    <div
      ref={setNodeRef}
      className={zoneClass[String(isOver) as 'true' | 'false']}
    >
      <Body text={`Drop here to start Day ${day}`} isMuted />
    </div>
  );
};
