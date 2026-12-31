import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { parseHours } from '../utils/parseHours.ts';
import { getPlaceDetails } from './googlePlaceDetails.ts';

const googlePlace = {
  id: 'abc',
  displayName: { text: 'Red Hills Market' },
  formattedAddress: '155 SW 7th St',
  location: { latitude: 45.27, longitude: -123.01 },
};
const fetchMock = vi.fn();

beforeEach(() => {
  vi.stubEnv('GOOGLE_PLACES_API_KEY', 'test-key');
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  fetchMock.mockReset();
});

describe('getPlaceDetails', () => {
  it('asks Google for opening hours and returns them as weekly rows', async () => {
    fetchMock.mockResolvedValue(
      Response.json({
        ...googlePlace,
        regularOpeningHours: {
          weekdayDescriptions: [
            'Monday: 11:00\u202fAM\u2009–\u20098:00\u202fPM',
            'Tuesday: Closed',
          ],
        },
      }),
    );

    const details = await getPlaceDetails('abc', 'token');

    const headers = new Headers(fetchMock.mock.calls[0][1].headers);

    expect(headers.get('X-Goog-FieldMask')).toContain(
      'regularOpeningHours.weekdayDescriptions',
    );
    expect(parseHours(details?.hours ?? '').map(({ day }) => day)).toEqual([
      'Monday',
      'Tuesday',
    ]);
  });

  it('returns no hours when Google has none', async () => {
    fetchMock.mockResolvedValue(Response.json(googlePlace));

    expect((await getPlaceDetails('abc', 'token'))?.hours).toBeNull();
  });
});
