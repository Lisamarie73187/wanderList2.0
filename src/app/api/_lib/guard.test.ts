import { beforeEach, describe, expect, it, vi } from 'vitest';
import { guardAi, guardLookup, guardPhoto } from './guard.ts';

const getClaims = vi.fn();

vi.mock('../../../services/supabase.ts', () => ({
  getSupabase: () => ({ auth: { getClaims } }),
}));

const LOOKUP_LIMIT = 25;
const PHOTO_LIMIT = 60;
const LOOKUP_LIMIT_PER_ADDRESS = 100;
const AI_LIMIT_PER_USER = 5;
const AI_LIMIT_PER_ADDRESS = 20;
const STATUS_UNAUTHORIZED = 401;
const STATUS_TOO_MANY_REQUESTS = 429;

const lookupRequest = (token?: string, address = '198.51.100.1') =>
  new Request('http://localhost/api/places/search', {
    headers: {
      'x-forwarded-for': address,
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
  });

const photoRequest = (address: string) =>
  new Request('http://localhost/api/places/abc/photo', {
    headers: { 'x-forwarded-for': `${address}, 10.0.0.1` },
  });

const signInAs = (userId: string) =>
  getClaims.mockResolvedValue({
    data: { claims: { sub: userId } },
    error: null,
  });

describe('guardLookup', () => {
  beforeEach(() => {
    getClaims.mockReset();
  });

  it('rejects a request with no token', async () => {
    const response = await guardLookup(lookupRequest());

    expect(response?.status).toBe(STATUS_UNAUTHORIZED);
    expect(getClaims).not.toHaveBeenCalled();
  });

  it('rejects a token Supabase does not accept', async () => {
    getClaims.mockResolvedValue({ data: null, error: new Error('bad') });

    const response = await guardLookup(lookupRequest('nope'));

    expect(response?.status).toBe(STATUS_UNAUTHORIZED);
  });

  it('lets a signed-in user through', async () => {
    signInAs('user-allowed');

    expect(await guardLookup(lookupRequest('good'))).toBeNull();
  });

  it('blocks a user after 25 requests and tells them when to retry', async () => {
    signInAs('user-busy');

    for (let count = 0; count < LOOKUP_LIMIT; count += 1) {
      expect(await guardLookup(lookupRequest('good'))).toBeNull();
    }
    const response = await guardLookup(lookupRequest('good'));

    expect(response?.status).toBe(STATUS_TOO_MANY_REQUESTS);
    expect(Number(response?.headers.get('Retry-After'))).toBeGreaterThan(0);
  });

  it('keeps each user’s count separate', async () => {
    signInAs('user-a');
    for (let count = 0; count < LOOKUP_LIMIT; count += 1) {
      await guardLookup(lookupRequest('good'));
    }

    signInAs('user-b');

    expect(await guardLookup(lookupRequest('good'))).toBeNull();
  });
});

describe('guardLookup by address', () => {
  beforeEach(() => {
    getClaims.mockReset();
  });

  it('stops an address that keeps sending fake tokens before asking Supabase', async () => {
    getClaims.mockResolvedValue({ data: null, error: new Error('bad') });

    for (let count = 0; count < LOOKUP_LIMIT_PER_ADDRESS; count += 1) {
      await guardLookup(lookupRequest('fake', '203.0.113.50'));
    }
    getClaims.mockClear();
    const response = await guardLookup(lookupRequest('fake', '203.0.113.50'));

    expect(response?.status).toBe(STATUS_TOO_MANY_REQUESTS);
    expect(getClaims).not.toHaveBeenCalled();
  });

  it('counts each address separately', async () => {
    signInAs('user-other-address');

    expect(await guardLookup(lookupRequest('good', '203.0.113.51'))).toBeNull();
  });
});

describe('guardAi', () => {
  beforeEach(() => {
    getClaims.mockReset();
  });

  it('rejects a request with no token', async () => {
    const response = await guardAi(lookupRequest(undefined, '203.0.113.60'));

    expect(response?.status).toBe(STATUS_UNAUTHORIZED);
  });

  it('lets a signed-in user make 5 requests, then blocks the 6th', async () => {
    signInAs('ai-user-busy');

    for (let count = 0; count < AI_LIMIT_PER_USER; count += 1) {
      expect(await guardAi(lookupRequest('good', '203.0.113.61'))).toBeNull();
    }
    const response = await guardAi(lookupRequest('good', '203.0.113.61'));

    expect(response?.status).toBe(STATUS_TOO_MANY_REQUESTS);
  });

  it('keeps its count apart from place lookups', async () => {
    signInAs('ai-user-separate');

    for (let count = 0; count < AI_LIMIT_PER_USER; count += 1) {
      await guardAi(lookupRequest('good', '203.0.113.62'));
    }

    expect(await guardLookup(lookupRequest('good', '203.0.113.63'))).toBeNull();
  });

  it('stops an address that keeps sending fake tokens', async () => {
    getClaims.mockResolvedValue({ data: null, error: new Error('bad') });

    for (let count = 0; count < AI_LIMIT_PER_ADDRESS; count += 1) {
      await guardAi(lookupRequest('fake', '203.0.113.64'));
    }
    getClaims.mockClear();
    const response = await guardAi(lookupRequest('fake', '203.0.113.64'));

    expect(response?.status).toBe(STATUS_TOO_MANY_REQUESTS);
    expect(getClaims).not.toHaveBeenCalled();
  });
});

describe('guardPhoto', () => {
  it('blocks an address after 60 photo requests', () => {
    for (let count = 0; count < PHOTO_LIMIT; count += 1) {
      expect(guardPhoto(photoRequest('203.0.113.7'))).toBeNull();
    }

    expect(guardPhoto(photoRequest('203.0.113.7'))?.status).toBe(
      STATUS_TOO_MANY_REQUESTS,
    );
  });

  it('counts each address separately', () => {
    for (let count = 0; count < PHOTO_LIMIT; count += 1) {
      guardPhoto(photoRequest('203.0.113.8'));
    }

    expect(guardPhoto(photoRequest('203.0.113.9'))).toBeNull();
  });
});
