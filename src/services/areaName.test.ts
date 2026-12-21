import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { getAreaName } from './areaName.ts';

const fetchMock = vi.fn();
const CENTER = { lat: 32.7157, lng: -117.1611 };

describe('getAreaName', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('NEXT_PUBLIC_MAPBOX_TOKEN', 'pk.test');
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('asks Mapbox about the center and returns a readable name', async () => {
    fetchMock.mockResolvedValue(
      Response.json({
        features: [
          {
            properties: {
              name: 'San Diego',
              place_formatted: 'California, United States',
            },
          },
          {
            properties: {
              name: 'California',
              place_formatted: 'United States',
            },
          },
        ],
      }),
    );

    const name = await getAreaName(CENTER);
    const url = new URL(fetchMock.mock.calls[0][0]);

    expect(name).toBe('San Diego, California, United States');
    expect(url.searchParams.get('latitude')).toBe('32.7157');
    expect(url.searchParams.get('longitude')).toBe('-117.1611');
  });

  it('returns null when Mapbox finds nothing', async () => {
    fetchMock.mockResolvedValue(Response.json({ features: [] }));

    expect(await getAreaName(CENTER)).toBeNull();
  });

  it('throws when Mapbox answers with an error', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 401 }));

    await expect(getAreaName(CENTER)).rejects.toThrow('401');
  });

  it('throws when the token is not set, without calling Mapbox', async () => {
    vi.stubEnv('NEXT_PUBLIC_MAPBOX_TOKEN', '');

    await expect(getAreaName(CENTER)).rejects.toThrow('not set');
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
