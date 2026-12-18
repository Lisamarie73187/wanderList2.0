import { Icon, type IconName } from '../../icons/Icon/index.tsx';
import './ActionButton.css';

type ActionButtonTone = 'primary' | 'danger' | 'neutral';
type ActionButtonVariant = 'text' | 'outline';

export interface ActionButtonProps {
  text: string;
  onClick: () => void;
  icon?: IconName;
  tone?: ActionButtonTone;
  variant?: ActionButtonVariant;
  disabled?: boolean;
}

export const ActionButton = ({
  text,
  onClick,
  icon,
  tone = 'primary',
  variant = 'text',
  disabled = false,
}: ActionButtonProps) => (
  <button
    type="button"
    className="action-button"
    data-tone={tone}
    data-variant={variant}
    disabled={disabled}
    onClick={onClick}
  >
    {icon && <Icon name={icon} />}
    {text}
  </button>
);
