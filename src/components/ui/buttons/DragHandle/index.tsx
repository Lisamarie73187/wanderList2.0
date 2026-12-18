import type { KeyboardEvent, PointerEvent } from 'react';
import { GripIcon } from '../../icons/GripIcon/index.tsx';
import './DragHandle.css';

export interface DragHandleProps {
  label: string;
  describedBy: string;
  isActive: boolean;
  isDisabled: boolean;
  onPointerDown: (event: PointerEvent<HTMLButtonElement>) => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
}

export const DragHandle = ({
  label,
  describedBy,
  isActive,
  isDisabled,
  onPointerDown,
  onKeyDown,
}: DragHandleProps) => (
  <button
    type="button"
    className="drag-handle"
    aria-label={label}
    aria-describedby={describedBy}
    aria-pressed={isActive}
    disabled={isDisabled}
    onPointerDown={onPointerDown}
    onKeyDown={onKeyDown}
  >
    <GripIcon />
  </button>
);
