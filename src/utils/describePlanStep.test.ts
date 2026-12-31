import { describe, expect, it } from 'vitest';
import { describePlanStep } from './describePlanStep.ts';

describe('describePlanStep', () => {
  it.each([
    ['reading', null, 'Reading your stops…'],
    ['searching', 'lunch', 'Searching for lunch…'],
    ['searching', null, 'Searching for places…'],
    ['checking', null, 'Checking the plan…'],
    ['fixing', null, 'Fixing the order…'],
  ] as const)('describes a %s step', (kind, subject, text) => {
    expect(describePlanStep({ kind, subject })).toBe(text);
  });
});
