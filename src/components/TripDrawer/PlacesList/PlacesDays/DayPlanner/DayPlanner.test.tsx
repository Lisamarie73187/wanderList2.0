import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AiRequestError } from '../../../../../services/aiRequestError.ts';
import { fetchDayPlan } from '../../../../../services/dayPlan.ts';
import { createPlace } from '../../../../../test/createPlace.ts';
import { createQueryWrapper } from '../../../../../test/createQueryWrapper.tsx';
import { groupPlacesByDay } from '../../../../../utils/groupPlacesByDay.ts';
import { DayPlanner } from './index.tsx';

const { reorderDay, tripState } = vi.hoisted(() => ({
  reorderDay: vi.fn(),
  tripState: { isSaving: false },
}));

vi.mock('../../../../../hooks/useTripPlaces.ts', () => ({
  useTripPlaces: () => ({
    reorderDay,
    isSaving: tripState.isSaving,
    settledDays: [],
  }),
}));
vi.mock('../../../../../services/dayPlan.ts', () => ({
  fetchDayPlan: vi.fn(),
}));

const buildDay = (stopCount: number) => {
  const places = Array.from({ length: stopCount }, (_, index) =>
    createPlace(`place-${index}`, 1, index),
  );

  return groupPlacesByDay(places)[0];
};

const renderPlanner = (stopCount: number) =>
  render(<DayPlanner day={buildDay(stopCount)} startDate="2026-12-28" />, {
    wrapper: createQueryWrapper(),
  });

const plan = {
  order: [
    { id: 'place-1', time: '09:30' },
    { id: 'place-0', time: '13:00' },
  ],
  reason: 'Starts at place-1 and ends at place-0.',
  suggestions: [],
};

const listOf = (name: string) =>
  within(screen.getByRole('region', { name }))
    .getAllByRole('listitem')
    .map((item) => item.textContent);

const startPlan = async () => {
  await userEvent.click(screen.getByRole('button', { name: /plan this day/i }));
  await userEvent.click(screen.getByRole('button', { name: 'Plan it' }));
};

beforeEach(() => {
  vi.resetAllMocks();
  reorderDay.mockResolvedValue(true);
  tripState.isSaving = false;
});

describe('DayPlanner', () => {
  it('turns the button off when a day has one stop', () => {
    renderPlanner(1);

    expect(
      screen.getByRole<HTMLButtonElement>('button', { name: /plan this day/i })
        .disabled,
    ).toBe(true);
  });

  it('opens the stop choices first and closes them on Cancel', async () => {
    renderPlanner(2);

    await userEvent.click(
      screen.getByRole('button', { name: /plan this day/i }),
    );

    expect(
      screen.getByRole('region', { name: 'Choose stops to keep in place' }),
    ).toBeTruthy();

    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(
      screen.queryByRole('region', { name: 'Choose stops to keep in place' }),
    ).toBeNull();
    expect(fetchDayPlan).not.toHaveBeenCalled();
  });

  it('shows each planning step as it is reported', async () => {
    vi.mocked(fetchDayPlan).mockImplementation((_request, onStep) => {
      onStep?.({ kind: 'hours', subject: 'place-1' });

      return new Promise(() => {});
    });
    renderPlanner(2);

    await startPlan();

    expect((await screen.findByRole('status')).textContent).toBe(
      'Checking hours at place-1…',
    );
  });

  it.each([
    ['allowance_spent', 429, 'Try again tomorrow'],
    ['rate_limited', 429, 'Wait a minute'],
    ['failed', 502, 'couldn’t be planned'],
  ] as const)(
    'explains a %s failure in plain words',
    async (failure, status, text) => {
      vi.mocked(fetchDayPlan).mockRejectedValue(
        new AiRequestError(failure, status),
      );
      renderPlanner(2);

      await startPlan();

      expect(await screen.findByText(new RegExp(text))).toBeTruthy();
    },
  );

  it('compares the current and suggested order side by side', async () => {
    vi.mocked(fetchDayPlan).mockResolvedValue(plan);
    renderPlanner(2);

    await startPlan();
    await screen.findByRole('heading', { name: 'Review your day plan' });

    expect(listOf('Current order')).toEqual(['1place-0', '2place-1']);
    expect(listOf('Suggested order')).toEqual([
      '1place-19:30 AM',
      '2place-01 PM',
    ]);
    expect(screen.getByText(plan.reason)).toBeTruthy();
  });

  it('applies the suggested order and closes the review', async () => {
    vi.mocked(fetchDayPlan).mockResolvedValue(plan);
    renderPlanner(2);

    await startPlan();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Apply order' }),
    );

    expect(reorderDay).toHaveBeenCalledWith(1, ['place-1', 'place-0']);
    expect(
      screen.queryByRole('region', { name: 'Suggested order' }),
    ).toBeNull();
  });

  it('closes the review without saving on Cancel', async () => {
    vi.mocked(fetchDayPlan).mockResolvedValue(plan);
    renderPlanner(2);

    await startPlan();
    await screen.findByRole('region', { name: 'Suggested order' });
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(reorderDay).not.toHaveBeenCalled();
    expect(
      screen.queryByRole('region', { name: 'Suggested order' }),
    ).toBeNull();
  });

  it('turns Apply off and asks to plan again when the day has changed', async () => {
    vi.mocked(fetchDayPlan).mockResolvedValue(plan);
    const { rerender } = renderPlanner(2);

    await startPlan();
    await screen.findByRole('region', { name: 'Suggested order' });
    rerender(<DayPlanner day={buildDay(3)} startDate="2026-12-28" />);

    expect(
      screen.getByRole<HTMLButtonElement>('button', { name: 'Apply order' })
        .disabled,
    ).toBe(true);
    expect(screen.getByText('This day changed. Plan it again.')).toBeTruthy();
  });

  it('keeps the review open with a message when the order cannot be saved', async () => {
    reorderDay.mockResolvedValue(false);
    vi.mocked(fetchDayPlan).mockResolvedValue(plan);
    renderPlanner(2);

    await startPlan();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Apply order' }),
    );

    expect(
      await screen.findByText('The new order couldn’t be saved. Try again.'),
    ).toBeTruthy();
    expect(
      screen.getByRole('region', { name: 'Suggested order' }),
    ).toBeTruthy();
  });
});
