import { useEffect, useRef, useState } from 'react';

// Dates are YYYY-MM-DD strings, read and written in the local time zone.
const toDate = (value: string): Date | undefined =>
  value ? new Date(`${value}T00:00:00`) : undefined;

const toValue = (date: Date): string => date.toLocaleDateString('en-CA');

export const useDateRange = (
  startDate: string,
  endDate: string,
  onChange: (startDate: string, endDate: string) => void,
) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const closeIfOutside = (event: Event) => {
      const { target } = event;

      if (target instanceof Node && !containerRef.current?.contains(target)) {
        setIsOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', closeIfOutside);
    document.addEventListener('focusin', closeIfOutside);
    document.addEventListener('keydown', closeOnEscape);

    return () => {
      document.removeEventListener('pointerdown', closeIfOutside);
      document.removeEventListener('focusin', closeIfOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen]);

  const toggle = () => setIsOpen((current) => !current);

  // The first pick sets the start and the second sets the end. A pick before
  // the start, or after a finished range, starts again.
  const selectDay = (day: Date) => {
    const value = toValue(day);
    const isPickingEnd = startDate && !endDate && value >= startDate;

    if (isPickingEnd) {
      onChange(startDate, value);
      return;
    }
    onChange(value, '');
  };

  const clear = () => {
    onChange('', '');
    triggerRef.current?.focus();
  };

  return {
    isOpen,
    containerRef,
    triggerRef,
    selectedRange: { from: toDate(startDate), to: toDate(endDate) },
    toggle,
    selectDay,
    clear,
  };
};
