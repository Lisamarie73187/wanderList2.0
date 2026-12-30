import { describe, expect, it } from 'vitest';
import type { PlanSuggestion } from '../types/dayPlan.ts';
import { pickDayPlanAdditions } from './pickDayPlanAdditions.ts';

const suggestion = (id: string, afterStopId: string): PlanSuggestion => ({
  place: {
    googlePlaceId: id,
    name: id,
    address: '',
    rating: 4.5,
    reviewCount: 300,
    website: null,
    primaryType: null,
    placeType: null,
    summary: null,
    lat: 45,
    lng: -123,
  },
  gap: 'Lunch',
  afterStopId,
  reason: 'Close to the trail.',
});

describe('pickDayPlanAdditions', () => {
  it('keeps only the chosen places, each with the stop it follows', () => {
    const suggestions = [suggestion('g1', 'a'), suggestion('g2', 'b')];

    expect(pickDayPlanAdditions(suggestions, ['g2'])).toEqual([
      { place: suggestions[1].place, afterId: 'b' },
    ]);
  });

  it('adds nothing when nothing is chosen', () => {
    expect(pickDayPlanAdditions([suggestion('g1', 'a')], [])).toEqual([]);
  });
});
