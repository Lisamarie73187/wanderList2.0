import type Anthropic from '@anthropic-ai/sdk';
import { describe, expect, it } from 'vitest';
import { getPlanStep } from './dayPlanSteps.ts';

const call = (name: string, input: unknown): Anthropic.ToolUseBlock => ({
  type: 'tool_use',
  id: 'call-1',
  name,
  input,
  caller: { type: 'direct' },
});

describe('getPlanStep', () => {
  it('shows the phrase Claude searches for', () => {
    expect(getPlanStep(call('search_places', { query: ' lunch ' }))).toEqual({
      kind: 'searching',
      subject: 'lunch',
    });
  });

  it('leaves the phrase out when it is not a valid search', () => {
    expect(
      getPlanStep(call('search_places', { query: 'x'.repeat(61) })),
    ).toEqual({ kind: 'searching', subject: null });
  });

  it('reports checking when Claude submits a plan', () => {
    expect(getPlanStep(call('submit_plan', {}))).toEqual({
      kind: 'checking',
      subject: null,
    });
  });

  it.each(['delete_trip', 'constructor', 'toString'])(
    'reports nothing for a tool it does not know: %s',
    (name) => {
      expect(getPlanStep(call(name, {}))).toBeNull();
    },
  );
});
