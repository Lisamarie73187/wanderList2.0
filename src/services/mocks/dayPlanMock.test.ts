import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { request } from '../../test/dayPlanFixtures.ts';
import { parseDayPlan } from '../../utils/parseDayPlan.ts';
import { getMockDayPlan } from './dayPlanMock.ts';

const settle = async <Value>(promise: Promise<Value>): Promise<Value> => {
  await vi.runAllTimersAsync();

  return promise;
};

describe('getMockDayPlan', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('waits before answering so the loading state can be seen', async () => {
    let isDone = false;
    void getMockDayPlan(request).then(() => {
      isDone = true;
    });

    await vi.advanceTimersByTimeAsync(1000);

    expect(isDone).toBe(false);
  });

  it('reports reading, an hours check, a search and checking along the way', async () => {
    const onStep = vi.fn();

    await settle(getMockDayPlan(request, onStep));

    expect(onStep.mock.calls.map(([step]) => step)).toEqual([
      { kind: 'reading', subject: null },
      { kind: 'hours', subject: 'Bar Hill Trail' },
      { kind: 'searching', subject: 'lunch' },
      { kind: 'checking', subject: null },
    ]);
  });

  it('reverses the stops, one hour apart from 9:00', async () => {
    const plan = await settle(getMockDayPlan(request));

    expect(plan.order.map(({ id }) => id)).toEqual(
      request.stops.map(({ id }) => id).toReversed(),
    );
    expect(plan.order[0].time).toBe('09:00');
    expect(plan.order[1].time).toBe('10:00');
  });

  it('passes the same check a real plan must pass', async () => {
    const plan = await settle(getMockDayPlan(request));

    const found = new Map(
      plan.suggestions.map(({ place }) => [place.googlePlaceId, place]),
    );
    const input = {
      order: plan.order,
      reason: plan.reason,
      suggestions: plan.suggestions.map(
        ({ place, gap, afterStopId, reason }) => ({
          place_id: place.googlePlaceId,
          gap,
          after_stop_id: afterStopId,
          reason,
        }),
      ),
    };

    expect(plan.suggestions.length).toBeGreaterThan(0);
    expect(parseDayPlan(input, request.stops, [], found)).toEqual({
      isValid: true,
      plan,
    });
  });
});
