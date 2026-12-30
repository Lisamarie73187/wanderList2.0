'use client';

import { useEffect, useId, useRef, type ReactNode } from 'react';
import { CloseIcon } from '../icons/CloseIcon/index.tsx';
import { SectionHeading } from '../text/SectionHeading/index.tsx';
import './Modal.css';

export type ModalSize = 'md' | 'lg';

export interface ModalProps {
  title: string;
  size?: ModalSize;
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

export const Modal = ({
  title,
  size = 'md',
  isOpen,
  onClose,
  children,
}: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }
    if (isOpen && !dialog.open) {
      dialog.showModal();
      dialog.focus();
    }
    if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      data-size={size}
      aria-labelledby={titleId}
      tabIndex={-1}
      onClose={onClose}
    >
      <header className="modal__header">
        <SectionHeading text={title} id={titleId} />
        <button
          type="button"
          className="modal__close"
          aria-label="Close"
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </header>
      {children}
    </dialog>
  );
};
