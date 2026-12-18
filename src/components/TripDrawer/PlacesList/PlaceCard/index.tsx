'use client';

import type { NumberedPlace } from '../../../../types/place.ts';
import {
  Body,
  Card,
  CardHeading,
  ChevronIcon,
  NumberBadge,
  Photo,
  Rating,
  VerticalContainer,
} from '../../../ui/index.ts';
import { getDetailsTriggerId } from '../../../../utils/getDetailsTriggerId.ts';
import { usePlaceCard } from './usePlaceCard.ts';
import './PlaceCard.css';

interface PlaceCardProps {
  place: NumberedPlace;
  colorIndex: number;
  isSelected: boolean;
  onSelect: () => void;
  onOpenDetails: () => void;
}

const cardClass: Record<'true' | 'false', string> = {
  true: 'place-card place-card--selected',
  false: 'place-card',
};

export const PlaceCard = ({
  place,
  colorIndex,
  isSelected,
  onSelect,
  onOpenDetails,
}: PlaceCardProps) => {
  const { cardRef, imageSrc, meta } = usePlaceCard(place, isSelected);
  const className = cardClass[String(isSelected) as 'true' | 'false'];

  return (
    <article ref={cardRef} className={className} data-day-color={colorIndex}>
      <Card size="none">
        <div className="place-card__row">
          <div className="place-card__media">
            <Photo src={imageSrc} fit="fill" />
            <div className="place-card__badge">
              <NumberBadge number={place.number} colorIndex={colorIndex} />
            </div>
          </div>
          <div className="place-card__content">
            <VerticalContainer>
              <CardHeading
                text={place.name}
                size="md"
                isSelected={isSelected}
                isTruncated
                onSelect={onSelect}
              />
              {place.rating !== null && (
                <Rating
                  value={place.rating}
                  reviewCount={place.review_count}
                  variant="compact"
                />
              )}
              <Body text={meta} size="sm" isMuted isTruncated />
            </VerticalContainer>
          </div>
          <button
            type="button"
            id={getDetailsTriggerId(place.id)}
            className="place-card__details"
            aria-label={`Details for ${place.name}`}
            onClick={onOpenDetails}
          >
            <ChevronIcon />
          </button>
        </div>
      </Card>
    </article>
  );
};
