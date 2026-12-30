import { describe, expect, it } from 'vitest';
import {
  GET_OPEN_HOURS_TOOL_NAME,
  SUBMIT_PLAN_TOOL_NAME,
  getOpenHoursTool,
  submitPlanTool,
} from './dayPlanTools.ts';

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

describe('getOpenHoursTool', () => {
  it('is named get_open_hours', () => {
    expect(getOpenHoursTool.name).toBe(GET_OPEN_HOURS_TOOL_NAME);
    expect(GET_OPEN_HOURS_TOOL_NAME).toBe('get_open_hours');
  });

  it('asks for a stop_id and a time, and nothing else', () => {
    expect(getOpenHoursTool.input_schema.required).toEqual(['stop_id', 'time']);
    expect(getOpenHoursTool.input_schema.additionalProperties).toBe(false);
    expect(Object.keys(getOpenHoursTool.input_schema.properties ?? {})).toEqual(
      ['stop_id', 'time'],
    );
  });

  it('tells Claude not to assume anything when the hours are unknown', () => {
    expect(getOpenHoursTool.description).toMatch(/unknown/);
    expect(getOpenHoursTool.description).toMatch(/do not assume/);
  });

  it('has a different name from the submit tool', () => {
    expect(getOpenHoursTool.name).not.toBe(submitPlanTool.name);
  });
});
