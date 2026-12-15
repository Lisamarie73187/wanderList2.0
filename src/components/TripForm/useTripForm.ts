import { useState } from 'react';
import { createTrip } from '../../services/trips.ts';
import type { Trip, TripDetails } from '../../types/trip.ts';
import type { TripFormErrors } from './types.ts';

const EMPTY_VALUES: TripDetails = {
  name: '',
  destination: '',
  startDate: '',
  endDate: '',
  notes: '',
};

const getErrors = ({ name, destination }: TripDetails): TripFormErrors => {
  const errors: TripFormErrors = {};

  if (!name.trim()) {
    errors.name = 'Enter a trip name.';
  }
  if (!destination.trim()) {
    errors.destination = 'Enter a destination.';
  }

  return errors;
};

export const useTripForm = (onSaved: (trip: Trip) => void) => {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState<TripFormErrors>({});
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<unknown>(null);

  const setValue = (field: keyof TripDetails, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async () => {
    const nextErrors = getErrors(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSaving(true);
    setSaveError(null);

    try {
      onSaved(await createTrip(values));
    } catch (error) {
      setSaveError(error);
      setIsSaving(false);
    }
  };

  return { values, errors, isSaving, saveError, setValue, handleSubmit };
};
