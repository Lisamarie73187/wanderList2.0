import './BaseButton.css';

export type ButtonSize = 'sm' | 'md';

export interface BaseButtonProps {
  text: string;
  size?: ButtonSize;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className: string;
  disabled?: boolean;
  isLoading?: boolean;
}

export const BaseButton = ({
  text,
  size = 'md',
  onClick,
  type = 'button',
  className,
  disabled = false,
  isLoading = false,
}: BaseButtonProps) => {
  const loadingClassName = isLoading ? 'base-button--loading' : '';

  return (
    <button
      type={type}
      className={`base-button ${className} ${loadingClassName}`}
      data-size={size}
      disabled={disabled || isLoading}
      onClick={onClick}
    >
      {isLoading && (
        <span className="base-button__spinner" aria-hidden="true" />
      )}
      {text}
    </button>
  );
};
