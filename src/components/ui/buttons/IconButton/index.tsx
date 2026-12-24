import { Icon, type IconName } from '../../icons/Icon/index.tsx';
import './IconButton.css';

type IconButtonFit = 'square' | 'fill';

export interface IconButtonProps {
  label: string;
  icon: IconName;
  onClick: () => void;
  disabled?: boolean;
  fit?: IconButtonFit;
}

export const IconButton = ({
  label,
  icon,
  onClick,
  disabled = false,
  fit = 'square',
}: IconButtonProps) => (
  <button
    type="button"
    className="icon-button"
    data-fit={fit}
    aria-label={label}
    disabled={disabled}
    onClick={onClick}
  >
    <Icon name={icon} />
  </button>
);
