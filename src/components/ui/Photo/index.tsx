'use client';

import Image from 'next/image';
import { useState } from 'react';
import { PHOTO_HEIGHT, PHOTO_WIDTH } from './constants.ts';
import './Photo.css';

type PhotoFit = 'wide' | 'fill';

export interface PhotoProps {
  src: string | null;
  alt?: string;
  fit?: PhotoFit;
}

export const Photo = ({ src, alt = '', fit = 'wide' }: PhotoProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || src === failedSrc) {
    return <div className="photo" data-fit={fit} data-empty />;
  }

  return (
    <Image
      className="photo"
      data-fit={fit}
      src={src}
      alt={alt}
      width={PHOTO_WIDTH}
      height={PHOTO_HEIGHT}
      onError={() => setFailedSrc(src)}
      unoptimized
    />
  );
};
