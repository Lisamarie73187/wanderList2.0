import { describe, expect, it } from 'vitest';
import { buildStop } from '../test/dayPlanFixtures.ts';
import { isGroundedPlanReason } from './isGroundedPlanReason.ts';

const WEEKDAY = 'Saturday';
const stops = [
  buildStop('trail', 'Fern Ridge Trail', 'Saturday: Open 24 hours'),
  buildStop('winery', 'Red Clay Vineyard', 'Saturday: 11:00 AM – 5:00 PM'),
  buildStop('garden', 'Quiet Pond Garden'),
];

describe('isGroundedPlanReason', () => {
  it.each([
    'The trail comes first because the winery opens at 11:00 AM.',
    'The trail is open all day, and the winery closes at 5 PM.',
    'Starts at the trail, then the winery.',
  ])('accepts a true reason: "%s"', (reason) => {
    expect(isGroundedPlanReason(reason, stops, WEEKDAY)).toBe(true);
  });

  it.each([
    'The trail comes first because the winery opens at 8:00 AM.',
    'Hike for 3 hours, then the winery.',
    'The top-rated winery opens at 11:00 AM.',
    'The winery opens at 11:00 AM and costs $20.',
  ])('rejects a claim that was not given: "%s"', (reason) => {
    expect(isGroundedPlanReason(reason, stops, WEEKDAY)).toBe(false);
  });

  it('rejects hours from another day of the week', () => {
    expect(
      isGroundedPlanReason('The winery opens at 11:00 AM.', stops, 'Monday'),
    ).toBe(false);
  });

  it('rejects any hours when the day has no date', () => {
    expect(
      isGroundedPlanReason('The winery opens at 11:00 AM.', stops, null),
    ).toBe(false);
  });
});
