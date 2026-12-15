'use client';

import type { Trip } from '../../types/trip.ts';
import { DateRange, ErrorMessage, Input, PrimaryButton } from '../ui/index.ts';
import './TripForm.css';
import { useTripForm } from './useTripForm.ts';

export interface TripFormProps {
  onSaved: (trip: Trip) => void;
}

export const TripForm = ({ onSaved }: TripFormProps) => {
  const { values, errors, isSaving, saveError, setValue, handleSubmit } =
    useTripForm(onSaved);

  return (
    <form className="trip-form" aria-label="New trip">
      <Input
        id="trip-name"
        label="Trip name"
        type="text"
        value={values.name}
        onChange={(value) => setValue('name', value)}
        error={errors.name}
      />
      <Input
        id="trip-destination"
        label="Destination"
        type="text"
        value={values.destination}
        onChange={(value) => setValue('destination', value)}
        error={errors.destination}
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
      <Input
        id="trip-notes"
        label="Notes"
        type="textarea"
        value={values.notes}
        onChange={(value) => setValue('notes', value)}
      />
      <PrimaryButton
        text="Create trip"
        onClick={handleSubmit}
        isLoading={isSaving}
      />
      {Boolean(saveError) && (
        <ErrorMessage
          type="error"
          message="Your trip couldn’t be saved. Please try again."
        />
      )}
    </form>
  );
};
