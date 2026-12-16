'use client';

import Image from 'next/image';
import type { NumberedPlace } from '../../../../types/place.ts';
import {
  Body,
  Card,
  NumberBadge,
  Rating,
  Select,
  VerticalContainer,
} from '../../../ui/index.ts';
import { IMAGE_HEIGHT, IMAGE_WIDTH, RATING_OPTIONS } from './constants.ts';
import { usePlaceCard } from './usePlaceCard.ts';
import './PlaceCard.css';

interface PlaceCardProps {
  place: NumberedPlace;
  colorIndex: number;
}

export const PlaceCard = ({ place, colorIndex }: PlaceCardProps) => {
  const { myRating, setMyRating, imageSrc, meta, handleImageError } =
    usePlaceCard(place);

  return (
    <li>
      <Card>
        <VerticalContainer>
          <div className="place-card__media">
            {imageSrc ? (
              <Image
                className="place-card__image"
                src={imageSrc}
                alt=""
                width={IMAGE_WIDTH}
                height={IMAGE_HEIGHT}
                onError={handleImageError}
                unoptimized
              />
            ) : (
              <div className="place-card__image place-card__image--empty" />
            )}
            <div className="place-card__badge">
              <NumberBadge number={place.number} colorIndex={colorIndex} />
            </div>
          </div>
          <h3 className="place-card__name">{place.name}</h3>
          {place.rating !== null && (
            <Rating value={place.rating} reviewCount={place.review_count} />
          )}
          <Body text={meta} isMuted />
          {place.description && <Body text={place.description} isClamped />}
          <Select
            id={`rate-${place.id}`}
            label="Rate this place"
            value={myRating}
            options={RATING_OPTIONS}
            placeholder="Choose a rating"
            onChange={setMyRating}
          />
        </VerticalContainer>
      </Card>
    </li>
  );
};
