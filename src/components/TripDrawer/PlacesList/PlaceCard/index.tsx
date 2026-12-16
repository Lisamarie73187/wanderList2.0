'use client';

import type { NumberedPlace } from '../../../../types/place.ts';
import {
  Body,
  Card,
  CardHeading,
  NumberBadge,
  Photo,
  Rating,
  Select,
  VerticalContainer,
} from '../../../ui/index.ts';
import { RATING_OPTIONS } from './constants.ts';
import { usePlaceCard } from './usePlaceCard.ts';
import './PlaceCard.css';

interface PlaceCardProps {
  place: NumberedPlace;
  colorIndex: number;
  isSelected: boolean;
  onSelect: () => void;
}

export const PlaceCard = ({
  place,
  colorIndex,
  isSelected,
  onSelect,
}: PlaceCardProps) => {
  const { cardRef, myRating, setMyRating, imageSrc, meta } = usePlaceCard(
    place,
    isSelected,
  );
  const selectedClassName = isSelected ? 'place-card--selected' : '';

  return (
    <li
      ref={cardRef}
      className={`place-card ${selectedClassName}`}
      data-day-color={colorIndex}
    >
      <Card>
        <VerticalContainer>
          <div className="place-card__media">
            <Photo src={imageSrc} />
            <div className="place-card__badge">
              <NumberBadge number={place.number} colorIndex={colorIndex} />
            </div>
          </div>
          <CardHeading>
            <button
              type="button"
              className="place-card__select"
              aria-pressed={isSelected}
              onClick={onSelect}
            >
              {place.name}
            </button>
          </CardHeading>
          {place.rating !== null && (
            <Rating value={place.rating} reviewCount={place.review_count} />
          )}
          <Body text={meta} isMuted />
          {place.description && <Body text={place.description} isClamped />}
          <div className="place-card__control">
            <Select
              id={`rate-${place.id}`}
              label="Rate this place"
              value={myRating}
              options={RATING_OPTIONS}
              placeholder="Choose a rating"
              onChange={setMyRating}
            />
          </div>
        </VerticalContainer>
      </Card>
    </li>
  );
};
