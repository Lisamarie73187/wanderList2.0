import { useEffect, useRef, useState } from 'react';
import type { NumberedPlace } from '../../../../types/place.ts';
import { getPlacePhotoSrc } from '../../../../utils/getPlacePhotoSrc.ts';
import { META_SEPARATOR } from './constants.ts';

export const usePlaceCard = (place: NumberedPlace, isSelected: boolean) => {
  const cardRef = useRef<HTMLLIElement>(null);
  const [myRating, setMyRating] = useState('');

  const imageSrc = getPlacePhotoSrc(place);
  const meta = [place.category, place.address]
    .filter(Boolean)
    .join(META_SEPARATOR);

  useEffect(() => {
    if (isSelected) {
      cardRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [isSelected]);

  return { cardRef, myRating, setMyRating, imageSrc, meta };
};
