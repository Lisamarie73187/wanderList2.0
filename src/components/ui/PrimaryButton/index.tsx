import { BaseButton, type BaseButtonProps } from '../BaseButton/index.tsx';
import './PrimaryButton.css';

export type PrimaryButtonProps = Omit<BaseButtonProps, 'className'>;

export const PrimaryButton = ({
  text,
  onClick,
  disabled,
  isLoading,
}: PrimaryButtonProps) => (
  <BaseButton
    text={text}
    onClick={onClick}
    disabled={disabled}
    isLoading={isLoading}
    className="primary-button"
  />
);
