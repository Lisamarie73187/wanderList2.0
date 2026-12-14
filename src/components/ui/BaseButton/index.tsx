import './BaseButton.css';

export interface BaseButtonProps {
  text: string;
  onClick: () => void;
  className: string;
  disabled?: boolean;
  isLoading?: boolean;
}

export const BaseButton = ({
  text,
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
