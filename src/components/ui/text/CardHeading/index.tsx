import './CardHeading.css';

interface CardHeadingProps {
  text: string;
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
  isSelected = false,
  isTruncated = false,
  onSelect,
}: CardHeadingProps) => {
  const className = headingClass[String(isTruncated) as 'true' | 'false'];

  if (!onSelect) {
    return (
      <h3 className={className}>
        <span className="card-heading__text">{text}</span>
      </h3>
    );
  }

  return (
    <h3 className={className}>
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
