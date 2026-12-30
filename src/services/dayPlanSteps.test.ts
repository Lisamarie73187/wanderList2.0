import type Anthropic from '@anthropic-ai/sdk';
import { describe, expect, it } from 'vitest';
import { request } from '../test/dayPlanFixtures.ts';
import { getPlanStep } from './dayPlanSteps.ts';

const call = (name: string, input: unknown): Anthropic.ToolUseBlock => ({
  type: 'tool_use',
  id: 'call-1',
  name,
  input,
  caller: { type: 'direct' },
});

describe('getPlanStep', () => {
  it('names the stop when Claude checks its hours', () => {
    expect(
      getPlanStep(
        call('get_open_hours', { stop_id: 'b', time: '11:30' }),
        request,
      ),
    ).toEqual({ kind: 'hours', stopName: 'Red Hills Market' });
  });

  it('leaves the stop out when the hours input is not valid', () => {
    expect(
      getPlanStep(call('get_open_hours', { stop_id: 'zzz' }), request),
    ).toEqual({ kind: 'hours', stopName: null });
  });

  it('reports checking when Claude submits a plan', () => {
    expect(getPlanStep(call('submit_plan', {}), request)).toEqual({
      kind: 'checking',
      stopName: null,
    });
  });

  it.each(['delete_trip', 'constructor', 'toString'])(
    'reports nothing for a tool it does not know: %s',
    (name) => {
      expect(getPlanStep(call(name, {}), request)).toBeNull();
    },
  );
});
