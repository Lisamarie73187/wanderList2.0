import { describe, expect, it } from 'vitest';
import { formatApplyText } from './formatApplyText.ts';

describe('formatApplyText', () => {
  it.each([
    [0, 'Apply order'],
    [1, 'Apply and add 1 place'],
    [3, 'Apply and add 3 places'],
  ])('reads well with %i places to add', (count, text) => {
    expect(formatApplyText(count)).toBe(text);
  });
});
