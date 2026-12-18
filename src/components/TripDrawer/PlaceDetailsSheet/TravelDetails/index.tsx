import type { NumberedPlace } from '../../../../types/place.ts';
import {
  ActionButton,
  Body,
  ErrorMessage,
  HorizontalContainer,
  Input,
  PrimaryButton,
  SectionHeading,
  SpaceBetweenContainer,
  VerticalContainer,
} from '../../../ui/index.ts';
import { NOTES_PLACEHOLDER, SAVE_ERROR_MESSAGE } from '../constants.ts';
import './TravelDetails.css';
import { useTravelDetails } from './useTravelDetails.ts';

interface TravelDetailsProps {
  place: NumberedPlace;
}

export const TravelDetails = ({ place }: TravelDetailsProps) => {
  const {
    isOpen,
    draft,
    setDraft,
    isSaving,
    hasError,
    handleOpen,
    handleCancel,
    handleSave,
  } = useTravelDetails(place);
  const buttonText = place.notes ? 'Edit travel details' : 'Add travel details';

  return (
    <section className="travel-details">
      <SpaceBetweenContainer>
        <SectionHeading text="Travel details" size="md" />
        {!isOpen && (
          <ActionButton
            text={buttonText}
            icon="plus"
            variant="outline"
            onClick={handleOpen}
          />
        )}
      </SpaceBetweenContainer>
      {!isOpen && place.notes && (
        <Body text={place.notes} size="sm" isPreWrapped />
      )}
      {isOpen && (
        <VerticalContainer>
          <Input
            id={`notes-${place.id}`}
            label="Travel details"
            type="textarea"
            value={draft}
            placeholder={NOTES_PLACEHOLDER}
            isLabelHidden
            size="sm"
            onChange={setDraft}
          />
          {hasError && (
            <ErrorMessage type="error" message={SAVE_ERROR_MESSAGE} />
          )}
          <HorizontalContainer>
            <ActionButton
              text="Cancel"
              tone="neutral"
              variant="outline"
              onClick={handleCancel}
            />
            <PrimaryButton
              size="sm"
              text="Save"
              onClick={handleSave}
              isLoading={isSaving}
            />
          </HorizontalContainer>
        </VerticalContainer>
      )}
    </section>
  );
};
