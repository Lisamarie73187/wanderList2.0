import './BaseButton.css';

export type ButtonSize = 'sm' | 'md';

export interface BaseButtonProps {
  text: string;
  size?: ButtonSize;
  onClick: () => void;
  className: string;
  disabled?: boolean;
  isLoading?: boolean;
}

export const BaseButton = ({
  text,
  size = 'md',
  onClick,
  className,
  disabled = false,
  isLoading = false,
}: BaseButtonProps) => {
  const loadingClassName = isLoading ? 'base-button--loading' : '';

  return (
    <button
      type="button"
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
