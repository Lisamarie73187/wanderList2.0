import { describe, expect, it } from 'vitest';
import { describePlanStep } from './describePlanStep.ts';

describe('describePlanStep', () => {
  it.each([
    ['reading', null, 'Reading your stops…'],
    ['hours', 'Red Hills Market', 'Checking hours at Red Hills Market…'],
    ['hours', null, 'Checking opening hours…'],
    ['checking', null, 'Checking the plan…'],
    ['fixing', null, 'Fixing the order…'],
  ] as const)('describes a %s step', (kind, stopName, text) => {
    expect(describePlanStep({ kind, stopName })).toBe(text);
  });
});
