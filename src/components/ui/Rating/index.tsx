import { MAX_STARS } from './constants.ts';
import { StarIcon } from '../icons/StarIcon/index.tsx';
import './Rating.css';

export interface RatingProps {
  value: number;
  reviewCount?: number | null;
}

const COUNT_FORMAT = new Intl.NumberFormat('en-US');

export const Rating = ({ value, reviewCount = null }: RatingProps) => {
  const filledStars = Math.round(value);
  const starKeys = Array.from({ length: MAX_STARS }, (_, star) => star + 1);
  const countText =
    reviewCount === null ? '' : ` (${COUNT_FORMAT.format(reviewCount)})`;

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
