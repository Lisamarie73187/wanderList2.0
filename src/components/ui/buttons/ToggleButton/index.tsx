import { Icon, type IconName } from '../../icons/Icon/index.tsx';
import './ToggleButton.css';

export interface ToggleButtonProps {
  text: string;
  icon: IconName;
  isOn: boolean;
  onToggle: () => void;
}

export const ToggleButton = ({
  text,
  icon,
  isOn,
  onToggle,
}: ToggleButtonProps) => (
  <button
    type="button"
    role="switch"
    className="toggle-button"
    aria-checked={isOn}
    onClick={onToggle}
  >
    <span className="toggle-button__track">
      <span className="toggle-button__knob">
        <Icon name={icon} />
      </span>
    </span>
    {text}
  </button>
);
