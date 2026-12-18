import { BaseButton, type BaseButtonProps } from '../BaseButton/index.tsx';
import './DangerButton.css';

export type DangerButtonProps = Omit<BaseButtonProps, 'className'>;

export const DangerButton = ({
  text,
  size,
  onClick,
  disabled,
  isLoading,
}: DangerButtonProps) => (
  <BaseButton
    text={text}
    size={size}
    onClick={onClick}
    disabled={disabled}
    isLoading={isLoading}
    className="danger-button"
  />
);
