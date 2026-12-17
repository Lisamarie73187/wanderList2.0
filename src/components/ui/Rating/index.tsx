import { MAX_STARS } from './constants.ts';
import { StarIcon } from '../icons/StarIcon/index.tsx';
import './Rating.css';

type RatingVariant = 'stars' | 'compact';

export interface RatingProps {
  value: number;
  reviewCount?: number | null;
  variant?: RatingVariant;
}

const COUNT_FORMAT = new Intl.NumberFormat('en-US');

export const Rating = ({
  value,
  reviewCount = null,
  variant = 'stars',
}: RatingProps) => {
  const filledStars = Math.round(value);
  const starKeys = Array.from({ length: MAX_STARS }, (_, star) => star + 1);
  const countText =
    reviewCount === null ? '' : ` (${COUNT_FORMAT.format(reviewCount)})`;

  if (variant === 'compact') {
    return (
      <p className="rating">
        <StarIcon isFilled />
        <span className="rating__value">{value.toFixed(1)}</span>
        <span className="rating__text">{countText.trim()}</span>
      </p>
    );
  }

  return (
    <p className="rating">
      <span
        className="rating__stars"
        role="img"
        aria-label={`${value.toFixed(1)} out of ${MAX_STARS} stars`}
      >
        {starKeys.map((star) => (
          <StarIcon key={star} isFilled={star <= filledStars} />
        ))}
      </span>
      <span className="rating__text">
        {value.toFixed(1)}
        {countText}
      </span>
    </p>
  );
};
