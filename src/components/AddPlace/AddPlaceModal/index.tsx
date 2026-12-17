'use client';

import { useState } from 'react';
import type { PlaceSuggestion } from '../../../types/placeSuggestion.ts';
import {
  Body,
  HorizontalContainer,
  Modal,
  PrimaryButton,
  SecondaryButton,
  Select,
  VerticalContainer,
  type SelectOption,
} from '../../ui/index.ts';
import {
  CANCEL_LABEL,
  DAY_PLACEHOLDER,
  MODAL_TITLE,
  confirmLabel,
} from './constants.ts';

interface AddPlaceModalProps {
  suggestion: PlaceSuggestion | null;
  dayOptions: SelectOption[];
  defaultDay: string;
  isAlreadyAdded: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export const AddPlaceModal = ({
  suggestion,
  dayOptions,
  defaultDay,
  isAlreadyAdded,
  onConfirm,
  onClose,
}: AddPlaceModalProps) => {
  const [selectedDay, setSelectedDay] = useState(defaultDay);

  return (
    <Modal title={MODAL_TITLE} isOpen={suggestion !== null} onClose={onClose}>
      <VerticalContainer>
        <Body text={suggestion?.name ?? ''} />
        <Body text={suggestion?.address ?? ''} isMuted />
        <Select
          id="add-place-day"
          label="Day"
          value={selectedDay}
          options={dayOptions}
          placeholder={DAY_PLACEHOLDER}
          onChange={setSelectedDay}
        />
        <HorizontalContainer>
          <SecondaryButton text={CANCEL_LABEL} onClick={onClose} />
          <PrimaryButton
            text={confirmLabel[String(isAlreadyAdded) as 'true' | 'false']}
            disabled={isAlreadyAdded || selectedDay === ''}
            onClick={onConfirm}
          />
        </HorizontalContainer>
      </VerticalContainer>
    </Modal>
  );
};
