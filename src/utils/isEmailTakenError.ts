const EMAIL_TAKEN_CODES = ['email_exists', 'user_already_exists'];

export const isEmailTakenError = (error: unknown): boolean => {
  if (typeof error !== 'object' || error === null || !('code' in error)) {
    return false;
  }

  return EMAIL_TAKEN_CODES.includes(String(error.code));
};
