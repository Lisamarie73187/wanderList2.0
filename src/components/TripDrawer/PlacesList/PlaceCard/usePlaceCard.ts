import { useEffect, useRef, useState } from 'react';
import type { NumberedPlace } from '../../../../types/place.ts';
import { META_SEPARATOR, PHOTO_PATH } from './constants.ts';

export const usePlaceCard = (place: NumberedPlace, isSelected: boolean) => {
  const cardRef = useRef<HTMLLIElement>(null);
  const [myRating, setMyRating] = useState('');
  const [hasImageFailed, setHasImageFailed] = useState(false);

  const lookedUpPhotoUrl = place.google_place_id
    ? PHOTO_PATH(place.google_place_id)
    : null;
  const imageSrc = hasImageFailed
    ? null
    : (place.photo_url ?? lookedUpPhotoUrl);
  const meta = [place.category, place.address]
    .filter(Boolean)
    .join(META_SEPARATOR);

  useEffect(() => {
    if (isSelected) {
      cardRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [isSelected]);

  const handleImageError = () => setHasImageFailed(true);

  return { cardRef, myRating, setMyRating, imageSrc, meta, handleImageError };
};
