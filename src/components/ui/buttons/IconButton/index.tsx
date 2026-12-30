import { Icon, type IconName } from '../../icons/Icon/index.tsx';
import './IconButton.css';

type IconButtonFit = 'square' | 'fill';

export interface IconButtonProps {
  label: string;
  icon: IconName;
  onClick: () => void;
  disabled?: boolean;
  isPressed?: boolean;
  fit?: IconButtonFit;
}

export const IconButton = ({
  label,
  icon,
  onClick,
  disabled = false,
  isPressed,
  fit = 'square',
}: IconButtonProps) => (
  <button
    type="button"
    className="icon-button"
    data-fit={fit}
    aria-label={label}
    aria-pressed={isPressed}
    disabled={disabled}
    onClick={onClick}
  >
    <Icon name={icon} />
  </button>
);
