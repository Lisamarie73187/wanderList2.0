import { BaseButton, type BaseButtonProps } from '../BaseButton/index.tsx';
import './SecondaryButton.css';

export type SecondaryButtonProps = Omit<BaseButtonProps, 'className'>;

export const SecondaryButton = ({
  text,
  size,
  onClick,
  disabled,
  isLoading,
}: SecondaryButtonProps) => (
  <BaseButton
    text={text}
    size={size}
    onClick={onClick}
    disabled={disabled}
    isLoading={isLoading}
    className="secondary-button"
  />
);
