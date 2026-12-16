'use client';

import Image from 'next/image';
import { useState } from 'react';
import { PHOTO_HEIGHT, PHOTO_WIDTH } from './constants.ts';
import './Photo.css';

export interface PhotoProps {
  src: string | null;
  alt?: string;
}

export const Photo = ({ src, alt = '' }: PhotoProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || src === failedSrc) {
    return <div className="photo photo--empty" />;
  }

  return (
    <Image
      className="photo"
      src={src}
      alt={alt}
      width={PHOTO_WIDTH}
      height={PHOTO_HEIGHT}
      onError={() => setFailedSrc(src)}
      unoptimized
    />
  );
};
