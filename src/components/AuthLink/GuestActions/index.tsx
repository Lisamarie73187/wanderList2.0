'use client';

import { useDisclosure } from '../../../hooks/useDisclosure.ts';
import { SaveAccountModal } from '../../SaveAccountModal/index.tsx';
import { Link, PrimaryButton } from '../../ui/index.ts';
import { LOGIN_PATH, LOGIN_TEXT, SAVE_TRIPS_TEXT } from '../constants.ts';
import './GuestActions.css';

export const GuestActions = () => {
  const { isOpen, open, close } = useDisclosure();

  return (
    <div className="guest-actions">
      <PrimaryButton text={SAVE_TRIPS_TEXT} size="sm" onClick={open} />
      <Link text={LOGIN_TEXT} href={LOGIN_PATH} isButton />
      <SaveAccountModal isOpen={isOpen} onClose={close} />
    </div>
  );
};
