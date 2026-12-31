import { describe, expect, it } from 'vitest';
import { buildStop } from '../test/dayPlanFixtures.ts';
import { describeOpenHours } from './describeOpenHours.ts';

const HOURS =
  'Monday: 11:00 AM – 2:00 PM, 5:00 – 9:00 PM | Tuesday: Closed | Wednesday: Open 24 hours | Thursday: Hours vary';

describe('describeOpenHours', () => {
  it.each([
    ['Monday', '11:00-14:00, 17:00-21:00'],
    ['Tuesday', 'closed all day'],
    ['Wednesday', 'open all day'],
    ['Thursday', 'unknown'],
    ['Saturday', 'unknown'],
    [null, 'unknown'],
  ])('describes %s as "%s"', (weekday, text) => {
    expect(
      describeOpenHours(buildStop('b', 'Red Hills Market', HOURS), weekday),
    ).toBe(text);
  });

  it('says unknown for a stop with no hours', () => {
    expect(
      describeOpenHours(buildStop('b', 'Red Hills Market'), 'Monday'),
    ).toBe('unknown');
  });
});
