import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { createTrip } from '../../services/trips.ts';
import type { Trip, TripDetails } from '../../types/trip.ts';
import type { TripFormErrors } from './types.ts';

const EMPTY_VALUES: TripDetails = {
  name: '',
  startDate: '',
  endDate: '',
};

const getErrors = ({ name }: TripDetails): TripFormErrors => {
  const errors: TripFormErrors = {};

  if (!name.trim()) {
    errors.name = 'Enter a trip name.';
  }

  return errors;
};

export const useTripForm = (onSaved: (trip: Trip) => void) => {
  const [values, setValues] = useState(EMPTY_VALUES);
  const [errors, setErrors] = useState<TripFormErrors>({});
  const saveMutation = useMutation({
    mutationFn: createTrip,
    onSuccess: onSaved,
  });

  const setValue = (field: keyof TripDetails, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = () => {
    const nextErrors = getErrors(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    saveMutation.mutate(values);
  };

  return {
    values,
    errors,
    isSaving: saveMutation.isPending || saveMutation.isSuccess,
    saveError: saveMutation.error,
    setValue,
    handleSubmit,
  };
};
