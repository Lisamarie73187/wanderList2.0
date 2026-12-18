import {
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  pointerWithin,
  useSensor,
  useSensors,
  type CollisionDetection,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  type UniqueIdentifier,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTripPlaces } from '../../../../../hooks/useTripPlaces.ts';
import { findPlacePosition } from '../../../../../utils/findPlacePosition.ts';
import { getAnnouncements } from './announcements.ts';
import { NEW_DAY_DROP_ID, POINTER_ACTIVATION_DISTANCE } from './constants.ts';
import { getNextDay, getPlaceMove } from './getPlaceMove.ts';

const detectNearestCollisions: CollisionDetection = (args) => {
  const pointerCollisions = pointerWithin(args);

  return pointerCollisions.length > 0 ? pointerCollisions : closestCenter(args);
};

export const useDayDrag = () => {
  const { days, previewMove, commitMove, cancelMove } = useTripPlaces();
  const [activeId, setActiveId] = useState<string | null>(null);
  const hasJustChangedDayRef = useRef(false);
  const lastOverIdRef = useRef<UniqueIdentifier | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      hasJustChangedDayRef.current = false;
    });

    return () => cancelAnimationFrame(frame);
  }, [days]);

  const collisionDetection: CollisionDetection = useCallback((args) => {
    const lastOverId = lastOverIdRef.current;

    if (hasJustChangedDayRef.current && lastOverId !== null) {
      return [{ id: lastOverId }];
    }

    const collisions = detectNearestCollisions(args);

    lastOverIdRef.current = collisions[0]?.id ?? null;

    return collisions;
  }, []);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: POINTER_ACTIVATION_DISTANCE },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragStart = ({ active }: DragStartEvent) =>
    setActiveId(String(active.id));

  const handleDragOver = ({ active, over }: DragOverEvent) => {
    if (!over || over.id === NEW_DAY_DROP_ID) {
      return;
    }

    const placeId = String(active.id);
    const move = getPlaceMove(days, placeId, String(over.id));
    const activePosition = findPlacePosition(days, placeId);

    if (move && move.toDay !== activePosition?.day) {
      hasJustChangedDayRef.current = true;
      previewMove(move);
    }
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveId(null);

    const move = over
      ? getPlaceMove(days, String(active.id), String(over.id))
      : null;

    if (!move) {
      cancelMove();
      return;
    }

    commitMove(move);
  };

  const handleDragCancel = () => {
    setActiveId(null);
    cancelMove();
  };

  const activePosition = activeId ? findPlacePosition(days, activeId) : null;

  return {
    sensors,
    collisionDetection,
    announcements: getAnnouncements(days),
    activePosition,
    nextDay: getNextDay(days),
    isDragging: activeId !== null,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    handleDragCancel,
  };
};
