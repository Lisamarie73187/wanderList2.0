import { useState } from 'react';
import {
  ActionButton,
  Body,
  DangerButton,
  ErrorMessage,
  HorizontalContainer,
  VerticalContainer,
} from '../../../ui/index.ts';
import { DELETE_ERROR_MESSAGE } from '../constants.ts';

interface DeletePlaceProps {
  placeName: string;
  isDeleting: boolean;
  hasError: boolean;
  onConfirm: () => void;
}

export const DeletePlace = ({
  placeName,
  isDeleting,
  hasError,
  onConfirm,
}: DeletePlaceProps) => {
  const [isConfirming, setIsConfirming] = useState(false);

  if (!isConfirming) {
    return (
      <ActionButton
        text="Delete place"
        icon="trash"
        tone="danger"
        onClick={() => setIsConfirming(true)}
      />
    );
  }

  return (
    <VerticalContainer>
      <Body
        size="sm"
        text={`Delete ${placeName} from this trip? This can’t be undone.`}
      />
      {hasError && <ErrorMessage type="error" message={DELETE_ERROR_MESSAGE} />}
      <HorizontalContainer>
        <ActionButton
          text="Cancel"
          tone="neutral"
          variant="outline"
          onClick={() => setIsConfirming(false)}
        />
        <DangerButton
          size="sm"
          text="Yes, delete"
          onClick={onConfirm}
          isLoading={isDeleting}
        />
      </HorizontalContainer>
    </VerticalContainer>
  );
};
