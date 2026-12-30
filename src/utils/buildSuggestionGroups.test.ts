import { describe, expect, it } from 'vitest';
import type { PlanSuggestion } from '../types/dayPlan.ts';
import { buildSuggestionGroups } from './buildSuggestionGroups.ts';

const suggestion = (id: string, gap: string): PlanSuggestion => ({
  place: {
    googlePlaceId: id,
    name: `Place ${id}`,
    address: '2 Main St',
    rating: 4.6,
    reviewCount: 900,
    website: null,
    primaryType: 'restaurant',
    placeType: 'Restaurant',
    summary: null,
    lat: 45.3,
    lng: -123,
  },
  gap,
  afterStopId: 'a',
  reason: `Reason for ${id}.`,
});

describe('buildSuggestionGroups', () => {
  it('groups places by gap, in the order the gaps first appear', () => {
    const groups = buildSuggestionGroups(
      [
        suggestion('g1', 'Lunch'),
        suggestion('g2', 'Coffee'),
        suggestion('g3', 'Lunch'),
      ],
      [],
    );

    expect(
      groups.map(({ gap, rows }) => [gap, rows.map(({ id }) => id)]),
    ).toEqual([
      ['Lunch', ['g1', 'g3']],
      ['Coffee', ['g2']],
    ]);
  });

  it('shows each place with its details, photo and whether it is chosen', () => {
    const [group] = buildSuggestionGroups([suggestion('g1', 'Lunch')], ['g1']);

    expect(group.rows[0]).toEqual({
      id: 'g1',
      name: 'Place g1',
      placeType: 'Restaurant',
      rating: 4.6,
      reviewCount: 900,
      website: null,
      reason: 'Reason for g1.',
      photoSrc: '/api/places/g1/photo',
      isChosen: true,
    });
  });

  it('keeps a web link and drops any other kind', () => {
    const withSite = (website: string) => ({
      ...suggestion('g1', 'Lunch'),
      place: { ...suggestion('g1', 'Lunch').place, website },
    });

    const [safe] = buildSuggestionGroups([withSite('https://a.com')], []);
    const [unsafe] = buildSuggestionGroups([withSite('javascript:x')], []);

    expect(safe.rows[0].website).toBe('https://a.com');
    expect(unsafe.rows[0].website).toBeNull();
  });

  it('has no groups when there are no suggestions', () => {
    expect(buildSuggestionGroups([], [])).toEqual([]);
  });
});
