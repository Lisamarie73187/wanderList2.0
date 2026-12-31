import { describe, expect, it } from 'vitest';
import { SUBMIT_PLAN_TOOL_NAME, submitPlanTool } from './dayPlanTools.ts';

interface OrderProperty {
  items: { required: string[]; additionalProperties: boolean };
}

describe('submitPlanTool', () => {
  it('is named submit_plan', () => {
    expect(submitPlanTool.name).toBe(SUBMIT_PLAN_TOOL_NAME);
    expect(SUBMIT_PLAN_TOOL_NAME).toBe('submit_plan');
  });

  it('asks for an order, a reason and suggestions, and nothing else', () => {
    expect(submitPlanTool.input_schema.required).toEqual([
      'order',
      'reason',
      'suggestions',
    ]);
    expect(submitPlanTool.input_schema.additionalProperties).toBe(false);
    expect(Object.keys(submitPlanTool.input_schema.properties ?? {})).toEqual([
      'order',
      'reason',
      'suggestions',
    ]);
  });

  it('describes each order entry as an id and a time', () => {
    const properties = submitPlanTool.input_schema.properties as Record<
      string,
      OrderProperty
    >;
    const { items } = properties.order;

    expect(items.required).toEqual(['id', 'time']);
    expect(items.additionalProperties).toBe(false);
  });
});
