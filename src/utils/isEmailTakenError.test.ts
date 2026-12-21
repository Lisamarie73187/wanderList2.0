import { describe, expect, it } from 'vitest';
import { isEmailTakenError } from './isEmailTakenError.ts';

describe('isEmailTakenError', () => {
  it('recognises the codes Supabase uses for a taken email', () => {
    expect(isEmailTakenError({ code: 'email_exists' })).toBe(true);
    expect(isEmailTakenError({ code: 'user_already_exists' })).toBe(true);
  });

  it('ignores other errors', () => {
    expect(isEmailTakenError({ code: 'invalid_credentials' })).toBe(false);
    expect(isEmailTakenError(new Error('network'))).toBe(false);
    expect(isEmailTakenError(null)).toBe(false);
    expect(isEmailTakenError('email_exists')).toBe(false);
  });
});
