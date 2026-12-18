import type { NumberedPlace } from '../../../../types/place.ts';
import { Body, CardHeading, VerticalContainer } from '../../../ui/index.ts';
import { PlaceHours } from '../PlaceHours/index.tsx';

interface PlaceAboutProps {
  place: NumberedPlace;
  weekday: string;
}

export const PlaceAbout = ({ place, weekday }: PlaceAboutProps) => {
  if (!place.description && !place.hours) return null;

  return (
    <VerticalContainer>
      {place.description && (
        <>
          <CardHeading text="About" />
          <Body text={place.description} size="sm" />
        </>
      )}
      {place.hours && <PlaceHours hours={place.hours} weekday={weekday} />}
    </VerticalContainer>
  );
};
