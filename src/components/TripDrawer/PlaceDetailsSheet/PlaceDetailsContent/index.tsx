import type { NumberedPlace } from '../../../../types/place.ts';
import {
  CloseButton,
  Photo,
  SecondaryButton,
  SectionHeading,
  VerticalContainer,
} from '../../../ui/index.ts';
import { DeletePlace } from '../DeletePlace/index.tsx';
import { PlaceAbout } from '../PlaceAbout/index.tsx';
import { PlaceOverview } from '../PlaceOverview/index.tsx';
import { TravelDetails } from '../TravelDetails/index.tsx';
import { usePlaceDetailsContent } from './usePlaceDetailsContent.ts';
import './PlaceDetailsContent.css';

interface PlaceDetailsContentProps {
  place: NumberedPlace;
  weekday: string;
}

const sheetClass: Record<'true' | 'false', string> = {
  true: 'place-details place-details--closing',
  false: 'place-details',
};

export const PlaceDetailsContent = ({
  place,
  weekday,
}: PlaceDetailsContentProps) => {
  const {
    sheetRef,
    handleRef,
    titleId,
    photoSrc,
    isClosing,
    isEditing,
    hasDeleteError,
    requestClose,
    handleDelete,
  } = usePlaceDetailsContent(place);

  return (
    <section
      ref={sheetRef}
      className={sheetClass[String(isClosing) as 'true' | 'false']}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <header ref={handleRef} className="place-details__hero">
        <Photo src={photoSrc} alt={place.name} fit="fill" />
        <CloseButton label="Close details" onClick={requestClose} isOverlay />
      </header>
      <VerticalContainer gap="sm">
        <SectionHeading text={place.name} size="lg" id={titleId} />
        <PlaceOverview place={place} />
      </VerticalContainer>
      <PlaceAbout place={place} weekday={weekday} />
      <hr className="place-details__divider" />
      <TravelDetails place={place} />
      <hr className="place-details__divider" />
      <footer className="place-details__footer">
        <DeletePlace
          placeName={place.name}
          isDeleting={isEditing}
          hasError={hasDeleteError}
          onConfirm={handleDelete}
        />
        <SecondaryButton text="Close" size="sm" onClick={requestClose} />
      </footer>
    </section>
  );
};
