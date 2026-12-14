'use client';

import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import { formatTripDates } from '../../../../utils/formatTripDates.ts';
import '../Input/Input.css';
import './DateRange.css';
import { useDateRange } from './useDateRange.ts';

export interface DateRangeProps {
  id: string;
  label: string;
  startDate: string;
  endDate: string;
  onChange: (startDate: string, endDate: string) => void;
}

export const DateRange = ({
  id,
  label,
  startDate,
  endDate,
  onChange,
}: DateRangeProps) => {
  const {
    isOpen,
    containerRef,
    triggerRef,
    selectedRange,
    toggle,
    selectDay,
    clear,
  } = useDateRange(startDate, endDate, onChange);
  const labelId = `${id}-label`;
  const hasDates = Boolean(startDate || endDate);
  const summary = hasDates
    ? formatTripDates(startDate, endDate)
    : 'Select dates';

  return (
    <div className="input date-range" ref={containerRef}>
      <span className="input__label" id={labelId}>
        {label}
      </span>
      <button
        type="button"
        id={id}
        ref={triggerRef}
        className="input__control date-range__trigger"
        onClick={toggle}
        aria-labelledby={`${labelId} ${id}`}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        {summary}
      </button>
      {isOpen && (
        <div className="date-range__dropdown" role="dialog" aria-label={label}>
          <DayPicker
            mode="range"
            autoFocus
            selected={selectedRange}
            defaultMonth={selectedRange.from}
            onSelect={(_, day) => selectDay(day)}
          />
          {hasDates && (
            <button type="button" className="date-range__clear" onClick={clear}>
              Clear
            </button>
          )}
        </div>
      )}
    </div>
  );
};
