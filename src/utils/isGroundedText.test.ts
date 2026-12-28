import { describe, expect, it } from 'vitest';
import { isGroundedText } from './isGroundedText.ts';

const facts = [
  'Bean There',
  '1 Main St, Davis, CA',
  'Coffee shop',
  'Roaster with 3 patios.',
  null,
];

describe('isGroundedText', () => {
  it('accepts text that only uses the given facts', () => {
    expect(isGroundedText('Coffee shop roaster on Main St.', facts)).toBe(true);
  });

  it('accepts a number that is in the facts', () => {
    expect(isGroundedText('Roaster with 3 patios.', facts)).toBe(true);
  });

  it('rejects a number that is not in the facts', () => {
    expect(isGroundedText('Roaster with 5 patios.', facts)).toBe(false);
  });

  it.each([
    'Highly rated roaster on Main St.',
    'Open until late on Main St.',
    'Cheap coffee on Main St.',
    'Famous roaster on Main St.',
    'Roaster since the old days.',
    'Roaster for about $5.',
  ])('rejects the unsupported claim in "%s"', (text) => {
    expect(isGroundedText(text, facts)).toBe(false);
  });

  it('treats null facts as missing', () => {
    expect(isGroundedText('Roaster on Main St.', [null, null])).toBe(true);
    expect(isGroundedText('Roaster with 3 patios.', [null])).toBe(false);
  });

  it.each([
    ['Open Air Market', 'Start at Open Air Market, then walk to the pier.'],
    ['Five Star Pizza', 'End the day at Five Star Pizza near the pier.'],
    ['The Menu Room', 'Lunch at the menu room before the museum.'],
  ])('ignores banned words inside the stop name %s', (name, text) => {
    expect(isGroundedText(text, [name], [name])).toBe(true);
  });

  it('still rejects a banned word outside the stop name', () => {
    expect(
      isGroundedText(
        'Open Air Market is open late.',
        ['Open Air Market'],
        ['Open Air Market'],
      ),
    ).toBe(false);
  });

  it('removes the longest name first', () => {
    expect(
      isGroundedText(
        'Start at Star Diner, end at Five Star Pizza.',
        [],
        ['Star Diner', 'Five Star Pizza'],
      ),
    ).toBe(true);
  });

  it('uses the facts from every stop together', () => {
    expect(
      isGroundedText('From the 2 trailheads to the 4 vineyards.', [
        'Trail with 2 trailheads',
        'Winery with 4 vineyards',
      ]),
    ).toBe(true);
  });
});
