'use client';

import {
  Body,
  DangerButton,
  ErrorMessage,
  Modal,
  SecondaryButton,
  VerticalContainer,
} from '../../../ui/index.ts';
import './DeleteTripModal.css';

interface DeleteTripModalProps {
  tripName: string;
  isOpen: boolean;
  isDeleting: boolean;
  hasError: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export const DeleteTripModal = ({
  tripName,
  isOpen,
  isDeleting,
  hasError,
  onConfirm,
  onClose,
}: DeleteTripModalProps) => (
  <Modal title="Delete this trip?" isOpen={isOpen} onClose={onClose}>
    <VerticalContainer>
      <Body
        text={`Are you sure you want to delete “${tripName}”? All of its places will be deleted too. This can’t be undone.`}
      />
      {hasError && (
        <ErrorMessage
          type="error"
          message="The trip couldn’t be deleted. Please try again."
        />
      )}
      <div className="delete-trip-modal__actions">
        <SecondaryButton
          text="Cancel"
          onClick={onClose}
          disabled={isDeleting}
        />
        <DangerButton
          text="Delete trip"
          onClick={onConfirm}
          isLoading={isDeleting}
        />
      </div>
    </VerticalContainer>
  </Modal>
);
