import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getAccessToken } from './auth.ts';
import { authorizedFetch } from './authorizedFetch.ts';

vi.mock('./auth.ts', () => ({ getAccessToken: vi.fn() }));

const fetchMock = vi.fn();

describe('authorizedFetch', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    fetchMock.mockResolvedValue(new Response(null));
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('sends the access token with the request', async () => {
    vi.mocked(getAccessToken).mockResolvedValue('abc');

    await authorizedFetch('/api/places/search', { method: 'GET' });

    const [url, init] = fetchMock.mock.calls[0];

    expect(url).toBe('/api/places/search');
    expect(init.method).toBe('GET');
    expect(new Headers(init.headers).get('Authorization')).toBe('Bearer abc');
  });

  it('sends the request without a header when signed out', async () => {
    vi.mocked(getAccessToken).mockResolvedValue(null);

    await authorizedFetch('/api/places/search');

    const [, init] = fetchMock.mock.calls[0];

    expect(new Headers(init.headers).has('Authorization')).toBe(false);
  });

  it('keeps headers the caller passes as a Headers object', async () => {
    vi.mocked(getAccessToken).mockResolvedValue('abc');

    await authorizedFetch('/api/places/search', {
      headers: new Headers({ Accept: 'application/json' }),
    });

    const [, init] = fetchMock.mock.calls[0];
    const headers = new Headers(init.headers);

    expect(headers.get('Accept')).toBe('application/json');
    expect(headers.get('Authorization')).toBe('Bearer abc');
  });
});
