import { useState } from 'react';
import type { NumberedPlace } from '../../../../types/place.ts';
import { META_SEPARATOR, PHOTO_PATH } from './constants.ts';

export const usePlaceCard = (place: NumberedPlace) => {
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

  const handleImageError = () => setHasImageFailed(true);

  return { myRating, setMyRating, imageSrc, meta, handleImageError };
};
