import { Icon } from '../../icons/Icon/index.tsx';
import './BackButton.css';

export interface BackButtonProps {
  text: string;
  onClick: () => void;
}

export const BackButton = ({ text, onClick }: BackButtonProps) => (
  <button type="button" className="back-button" onClick={onClick}>
    <Icon name="arrow-left" />
    {text}
  </button>
);
