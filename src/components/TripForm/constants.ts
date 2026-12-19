export type TripFormMode = 'create' | 'edit';

interface TripFormCopy {
  label: string;
  submitText: string;
}

export const TRIP_FORM_COPY: Record<TripFormMode, TripFormCopy> = {
  create: { label: 'New trip', submitText: 'Create trip' },
  edit: { label: 'Edit trip', submitText: 'Save changes' },
};

export const CANCEL_TEXT = 'Cancel';
export const SAVE_ERROR_MESSAGE =
  'Your trip couldn’t be saved. Please try again.';
