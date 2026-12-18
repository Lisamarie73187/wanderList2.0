import type { Place } from '../../../../types/place.ts';
import type { IconName } from '../../../ui/index.ts';

export interface PlaceLink {
  text: string;
  href: string;
  icon: IconName;
  isExternal: boolean;
}

const DIRECTIONS_URL = 'https://www.google.com/maps/dir/?api=1&destination=';

export const getPlaceLinks = (place: Place): PlaceLink[] => {
  const links: (PlaceLink | null)[] = [
    place.website
      ? {
          text: 'Website',
          href: place.website,
          icon: 'globe',
          isExternal: true,
        }
      : null,
    place.phone
      ? {
          text: 'Call',
          href: `tel:${place.phone}`,
          icon: 'phone',
          isExternal: false,
        }
      : null,
    {
      text: 'Directions',
      href: `${DIRECTIONS_URL}${place.lat},${place.lng}`,
      icon: 'directions',
      isExternal: true,
    },
  ];

  return links.filter((link) => link !== null);
};
