import { describe, expect, it } from 'vitest';
import {
  AiRequestError,
  getAiFailure,
  toAiRequestError,
} from './aiRequestError.ts';

describe('toAiRequestError', () => {
  it('spots a spent daily allowance', async () => {
    const error = await toAiRequestError(
      Response.json({ error: 'ai_allowance_spent' }, { status: 429 }),
    );

    expect(error.failure).toBe('allowance_spent');
  });

  it('treats a 429 with no body as the per-minute limit', async () => {
    const error = await toAiRequestError(new Response(null, { status: 429 }));

    expect(error.failure).toBe('rate_limited');
  });

  it('treats a 429 with another code as the per-minute limit', async () => {
    const error = await toAiRequestError(
      Response.json({ error: 'something_else' }, { status: 429 }),
    );

    expect(error.failure).toBe('rate_limited');
  });

  it('treats a 429 with broken JSON as the per-minute limit', async () => {
    const error = await toAiRequestError(
      new Response('{not json', {
        status: 429,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    expect(error.failure).toBe('rate_limited');
  });

  it('treats any other status as a plain failure', async () => {
    const error = await toAiRequestError(new Response(null, { status: 502 }));

    expect(error.failure).toBe('failed');
    expect(error.message).toContain('502');
  });
});

describe('getAiFailure', () => {
  it('has no failure when there is no error', () => {
    expect(getAiFailure(null)).toBeNull();
  });

  it('reads the kind from an AI request error', () => {
    expect(getAiFailure(new AiRequestError('allowance_spent', 429))).toBe(
      'allowance_spent',
    );
  });

  it('treats any other error as a plain failure', () => {
    expect(getAiFailure(new TypeError('Failed to fetch'))).toBe('failed');
  });
});
