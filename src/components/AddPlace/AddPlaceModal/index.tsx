'use client';

import { useState } from 'react';
import type { PlaceSuggestion } from '../../../types/placeSuggestion.ts';
import {
  ErrorMessage,
  Modal,
  PrimaryButton,
  SecondaryButton,
  Select,
  VerticalContainer,
  type SelectOption,
} from '../../ui/index.ts';
import { PlaceSummary } from './PlaceSummary/index.tsx';
import './AddPlaceModal.css';
import {
  CANCEL_LABEL,
  DAY_LABEL,
  DAY_PLACEHOLDER,
  ERROR_MESSAGE,
  MODAL_TITLE,
  confirmLabel,
} from './constants.ts';

interface AddPlaceModalProps {
  suggestion: PlaceSuggestion | null;
  dayOptions: SelectOption[];
  defaultDay: string;
  isAlreadyAdded: boolean;
  isSaving: boolean;
  hasError: boolean;
  onConfirm: (day: string) => void;
  onClose: () => void;
}

export const AddPlaceModal = ({
  suggestion,
  dayOptions,
  defaultDay,
  isAlreadyAdded,
  isSaving,
  hasError,
  onConfirm,
  onClose,
}: AddPlaceModalProps) => {
  const [selectedDay, setSelectedDay] = useState(defaultDay);

  return (
    <Modal title={MODAL_TITLE} isOpen={suggestion !== null} onClose={onClose}>
      <VerticalContainer>
        <PlaceSummary suggestion={suggestion} />
        <Select
          id="add-place-day"
          label={DAY_LABEL}
          value={selectedDay}
          options={dayOptions}
          placeholder={DAY_PLACEHOLDER}
          onChange={setSelectedDay}
        />
        {hasError && <ErrorMessage type="error" message={ERROR_MESSAGE} />}
        <div className="add-place-modal__actions">
          <SecondaryButton text={CANCEL_LABEL} onClick={onClose} />
          <PrimaryButton
            text={confirmLabel[String(isAlreadyAdded) as 'true' | 'false']}
            disabled={isAlreadyAdded || selectedDay === ''}
            isLoading={isSaving}
            onClick={() => onConfirm(selectedDay)}
          />
        </div>
      </VerticalContainer>
    </Modal>
  );
};
