'use client';

import type { Trip } from '../../types/trip.ts';
import {
  DateRange,
  ErrorMessage,
  Input,
  PrimaryButton,
  SecondaryButton,
} from '../ui/index.ts';
import {
  CANCEL_TEXT,
  SAVE_ERROR_MESSAGE,
  TRIP_FORM_COPY,
  type TripFormMode,
} from './constants.ts';
import './TripForm.css';
import { useTripForm } from './useTripForm.ts';

export interface TripFormProps {
  onSaved: (trip: Trip) => void;
  trip?: Trip;
  onCancel?: () => void;
}

const getMode = (trip?: Trip): TripFormMode => (trip ? 'edit' : 'create');

export const TripForm = ({ onSaved, trip, onCancel }: TripFormProps) => {
  const { values, errors, isSaving, saveError, setValue, handleSubmit } =
    useTripForm(onSaved, trip);
  const { label, submitText } = TRIP_FORM_COPY[getMode(trip)];

  return (
    <form className="trip-form" aria-label={label}>
      <Input
        id="trip-name"
        label="Trip name"
        type="text"
        value={values.name}
        onChange={(value) => setValue('name', value)}
        error={errors.name}
      />
      <DateRange
        id="trip-dates"
        label="Trip dates"
        startDate={values.startDate}
        endDate={values.endDate}
        onChange={(startDate, endDate) => {
          setValue('startDate', startDate);
          setValue('endDate', endDate);
        }}
      />
      {Boolean(saveError) && (
        <ErrorMessage type="error" message={SAVE_ERROR_MESSAGE} />
      )}
      <div className="trip-form__actions">
        {onCancel && (
          <SecondaryButton
            text={CANCEL_TEXT}
            onClick={onCancel}
            disabled={isSaving}
          />
        )}
        <PrimaryButton
          text={submitText}
          onClick={handleSubmit}
          isLoading={isSaving}
        />
      </div>
    </form>
  );
};
