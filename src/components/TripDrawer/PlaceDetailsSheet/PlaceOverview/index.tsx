import type { NumberedPlace } from '../../../../types/place.ts';
import {
  Body,
  ChipLink,
  HorizontalContainer,
  PinIcon,
  Rating,
  VerticalContainer,
} from '../../../ui/index.ts';
import { getPlaceLinks } from './getPlaceLinks.ts';
import './PlaceOverview.css';

interface PlaceOverviewProps {
  place: NumberedPlace;
}

export const PlaceOverview = ({ place }: PlaceOverviewProps) => {
  const links = getPlaceLinks(place);
  const hasRating = place.rating !== null;
  const hasRatingRow = hasRating || Boolean(place.category);
  const hasAddress = Boolean(place.address);
  const hasLinks = links.length > 0;

  return (
    <VerticalContainer>
      {hasRatingRow && (
        <HorizontalContainer>
          {place.rating !== null && (
            <Rating
              value={place.rating}
              reviewCount={place.review_count}
              variant="compact"
            />
          )}
          {place.category && (
            <Body
              size="sm"
              text={hasRating ? `· ${place.category}` : place.category}
              isMuted
            />
          )}
        </HorizontalContainer>
      )}
      {hasAddress && (
        <HorizontalContainer>
          <span className="place-overview__pin">
            <PinIcon />
          </span>
          <Body text={place.address} size="sm" isMuted />
        </HorizontalContainer>
      )}
      {hasLinks && (
        <ul className="place-overview__links">
          {links.map(({ text, href, icon, isExternal }) => (
            <li key={text}>
              <ChipLink
                text={text}
                href={href}
                icon={icon}
                isExternal={isExternal}
              />
            </li>
          ))}
        </ul>
      )}
    </VerticalContainer>
  );
};
