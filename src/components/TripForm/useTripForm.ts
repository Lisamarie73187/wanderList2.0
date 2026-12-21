import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { queryKeys } from '../../hooks/queryKeys.ts';
import { ensureSession } from '../../services/auth.ts';
import { createTrip, updateTrip } from '../../services/trips.ts';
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

const getInitialValues = (trip?: Trip): TripDetails =>
  trip
    ? { name: trip.name, startDate: trip.startDate, endDate: trip.endDate }
    : EMPTY_VALUES;

const createAsCurrentUser = async (details: TripDetails): Promise<Trip> => {
  await ensureSession();

  return createTrip(details);
};

export const useTripForm = (onSaved: (trip: Trip) => void, trip?: Trip) => {
  const queryClient = useQueryClient();
  const [values, setValues] = useState(() => getInitialValues(trip));
  const [errors, setErrors] = useState<TripFormErrors>({});
  const saveMutation = useMutation({
    mutationFn: (details: TripDetails) =>
      trip ? updateTrip(trip.id, details) : createAsCurrentUser(details),
    onSuccess: (saved) => {
      queryClient.setQueryData(queryKeys.trip(saved.id), saved);
      queryClient.invalidateQueries({ queryKey: queryKeys.trips() });
      onSaved(saved);
    },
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
