import { describe, expect, it } from 'vitest';
import type { ExplorePlace } from '../types/explorePlace.ts';
import { pickPopularPlaces } from './pickPopularPlaces.ts';

const place = (
  googlePlaceId: string,
  rating: number | null,
  reviewCount: number | null,
): ExplorePlace => ({
  googlePlaceId,
  name: googlePlaceId,
  address: '',
  rating,
  reviewCount,
  website: null,
  primaryType: null,
  placeType: null,
  summary: null,
  lat: 45,
  lng: -123,
});

const ids = (places: ExplorePlace[]) =>
  places.map(({ googlePlaceId }) => googlePlaceId);

describe('pickPopularPlaces', () => {
  it('keeps places rated 4.3 or more with 100 or more reviews', () => {
    expect(
      ids(
        pickPopularPlaces(
          [
            place('loved', 4.6, 900),
            place('low-rated', 3.9, 900),
            place('few-reviews', 4.9, 12),
            place('unrated', null, null),
            place('just-in', 4.3, 100),
          ],
          [],
        ),
      ),
    ).toEqual(['loved', 'just-in']);
  });

  it('puts the most reviewed first and keeps at most five', () => {
    const places = [100, 700, 300, 900, 200, 500].map((count) =>
      place(`p${count}`, 4.5, count),
    );

    expect(ids(pickPopularPlaces(places, []))).toEqual([
      'p900',
      'p700',
      'p500',
      'p300',
      'p200',
    ]);
  });

  it('skips places that are already in the trip', () => {
    expect(
      ids(
        pickPopularPlaces(
          [place('in-trip', 4.8, 800), place('new', 4.5, 300)],
          ['in-trip'],
        ),
      ),
    ).toEqual(['new']);
  });
});
