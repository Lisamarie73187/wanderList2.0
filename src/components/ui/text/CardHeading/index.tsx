import './CardHeading.css';

export type CardHeadingSize = 'md' | 'lg';

interface CardHeadingProps {
  text: string;
  size?: CardHeadingSize;
  isSelected?: boolean;
  isTruncated?: boolean;
  onSelect?: () => void;
}

const headingClass: Record<'true' | 'false', string> = {
  true: 'card-heading card-heading--truncated',
  false: 'card-heading',
};

export const CardHeading = ({
  text,
  size = 'lg',
  isSelected = false,
  isTruncated = false,
  onSelect,
}: CardHeadingProps) => {
  const className = headingClass[String(isTruncated) as 'true' | 'false'];

  if (!onSelect) {
    return (
      <h3 className={className} data-size={size}>
        <span className="card-heading__text">{text}</span>
      </h3>
    );
  }

  return (
    <h3 className={className} data-size={size}>
      <button
        type="button"
        className="card-heading__button"
        aria-pressed={isSelected}
        onClick={onSelect}
      >
        <span className="card-heading__text">{text}</span>
      </button>
    </h3>
  );
};
