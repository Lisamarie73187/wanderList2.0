'use client';

import { LoginForm } from '../LoginForm/index.tsx';
import { Body, Modal, VerticalContainer } from '../ui/index.ts';
import { INTRO_TEXT, MODAL_TITLE } from './constants.ts';
import { useSaveAccountModal } from './useSaveAccountModal.ts';

export interface SaveAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SaveAccountModal = ({
  isOpen,
  onClose,
}: SaveAccountModalProps) => {
  const { handleSignedIn } = useSaveAccountModal(onClose);

  return (
    <Modal title={MODAL_TITLE} isOpen={isOpen} onClose={onClose}>
      <VerticalContainer>
        <Body text={INTRO_TEXT} />
        {isOpen && (
          <LoginForm onSignedIn={handleSignedIn} initialMode="signUp" />
        )}
      </VerticalContainer>
    </Modal>
  );
};
