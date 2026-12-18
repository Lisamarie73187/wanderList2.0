import { useCallback, useEffect, useState, type RefObject } from 'react';
import {
  CLOSE_ANIMATION_MS,
  DISMISS_DRAG_PX,
  DRAG_OFFSET_PROPERTY,
} from '../constants.ts';

export const useSheetDismiss = (
  sheetRef: RefObject<HTMLElement | null>,
  handleRef: RefObject<HTMLElement | null>,
  onClosed: () => void,
) => {
  const [isClosing, setIsClosing] = useState(false);

  const requestClose = useCallback(() => setIsClosing(true), []);

  useEffect(() => {
    if (!isClosing) {
      return;
    }

    const timer = setTimeout(onClosed, CLOSE_ANIMATION_MS);

    return () => clearTimeout(timer);
  }, [isClosing, onClosed]);

  useEffect(() => {
    const sheet = sheetRef.current;
    const handle = handleRef.current;

    if (!sheet || !handle) {
      return;
    }

    let startY: number | null = null;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Element && event.target.closest('button')) {
        return;
      }

      startY = event.clientY;
      handle.setPointerCapture(event.pointerId);
      sheet.dataset.dragging = 'true';
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (startY === null) {
        return;
      }

      const offset = Math.max(0, event.clientY - startY);

      sheet.style.setProperty(DRAG_OFFSET_PROPERTY, `${offset}px`);
    };

    const handlePointerEnd = (event: PointerEvent) => {
      if (startY === null) {
        return;
      }

      const distance = event.clientY - startY;

      startY = null;
      delete sheet.dataset.dragging;

      if (distance > DISMISS_DRAG_PX) {
        setIsClosing(true);
        return;
      }

      sheet.style.removeProperty(DRAG_OFFSET_PROPERTY);
    };

    handle.addEventListener('pointerdown', handlePointerDown);
    handle.addEventListener('pointermove', handlePointerMove);
    handle.addEventListener('pointerup', handlePointerEnd);
    handle.addEventListener('pointercancel', handlePointerEnd);

    return () => {
      handle.removeEventListener('pointerdown', handlePointerDown);
      handle.removeEventListener('pointermove', handlePointerMove);
      handle.removeEventListener('pointerup', handlePointerEnd);
      handle.removeEventListener('pointercancel', handlePointerEnd);
    };
  }, [sheetRef, handleRef]);

  return { isClosing, requestClose };
};
