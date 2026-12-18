import { CloseIcon } from '../../icons/CloseIcon/index.tsx';
import './CloseButton.css';

export interface CloseButtonProps {
  label: string;
  onClick: () => void;
  isOverlay?: boolean;
}

const buttonClass: Record<'true' | 'false', string> = {
  true: 'close-button close-button--overlay',
  false: 'close-button',
};

export const CloseButton = ({
  label,
  onClick,
  isOverlay = false,
}: CloseButtonProps) => (
  <button
    type="button"
    className={buttonClass[String(isOverlay) as 'true' | 'false']}
    aria-label={label}
    onClick={onClick}
  >
    <CloseIcon />
  </button>
);
