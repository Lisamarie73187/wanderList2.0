import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { createPlace } from '../../../../../test/createPlace.ts';
import { useDayPlanSetup } from './useDayPlanSetup.ts';

const places = [
  { ...createPlace('hotel', 1, 0), category: 'Hotel' },
  createPlace('park', 1, 1),
  { ...createPlace('camp', 1, 2), category: 'Campground' },
  createPlace('other-day', 2, 0),
];

const render = () => renderHook(() => useDayPlanSetup(places, 1));

describe('useDayPlanSetup', () => {
  it('starts closed with nothing fixed', () => {
    const { result } = render();

    expect(result.current.isOpen).toBe(false);
    expect(result.current.fixedIds).toEqual([]);
  });

  it('opens with that day’s lodging already turned on', () => {
    const { result } = render();

    act(() => result.current.open());

    expect(result.current.isOpen).toBe(true);
    expect(result.current.fixedIds).toEqual(['hotel', 'camp']);
    expect(
      result.current.rows.map(({ id, number, isFixed }) => [
        id,
        number,
        isFixed,
      ]),
    ).toEqual([
      ['hotel', 1, true],
      ['park', 2, false],
      ['camp', 3, true],
    ]);
  });

  it('turns a stop on and off', () => {
    const { result } = render();

    act(() => result.current.open());
    act(() => result.current.toggle('park'));
    act(() => result.current.toggle('hotel'));

    expect(result.current.fixedIds).toEqual(['camp', 'park']);
  });

  it('can run only while at least two stops can still move', () => {
    const { result } = render();

    act(() => result.current.open());

    expect(result.current.canRun).toBe(false);

    act(() => result.current.toggle('camp'));

    expect(result.current.canRun).toBe(true);
  });

  it('forgets the choices when closed', () => {
    const { result } = render();

    act(() => result.current.open());
    act(() => result.current.close());

    expect(result.current.isOpen).toBe(false);
    expect(result.current.fixedIds).toEqual([]);
  });
});
