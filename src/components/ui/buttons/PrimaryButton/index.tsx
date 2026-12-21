import { BaseButton, type BaseButtonProps } from '../BaseButton/index.tsx';
import './PrimaryButton.css';

export type PrimaryButtonProps = Omit<BaseButtonProps, 'className'>;

export const PrimaryButton = ({
  text,
  size,
  onClick,
  type,
  disabled,
  isLoading,
}: PrimaryButtonProps) => (
  <BaseButton
    text={text}
    size={size}
    onClick={onClick}
    type={type}
    disabled={disabled}
    isLoading={isLoading}
    className="primary-button"
  />
);
