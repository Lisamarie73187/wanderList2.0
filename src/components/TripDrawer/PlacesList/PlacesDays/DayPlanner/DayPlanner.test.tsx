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
  useTripPlaces: () => ({ reorderDay, isSaving: tripState.isSaving }),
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

  it('shows that it is planning after the button is pressed', async () => {
    vi.mocked(fetchDayPlan).mockReturnValue(new Promise(() => {}));
    renderPlanner(2);

    await userEvent.click(
      screen.getByRole('button', { name: /plan this day/i }),
    );

    expect(screen.getByRole('status').textContent).toBe('Planning your day…');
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

      await userEvent.click(
        screen.getByRole('button', { name: /plan this day/i }),
      );

      expect((await screen.findByText(new RegExp(text))).textContent).toContain(
        text,
      );
    },
  );

  it('shows the suggested order and hides it on Dismiss', async () => {
    vi.mocked(fetchDayPlan).mockResolvedValue({
      order: [
        { id: 'place-1', time: '09:30' },
        { id: 'place-0', time: '13:00' },
      ],
      reason: 'Starts at place-1 and ends at place-0.',
    });
    renderPlanner(2);

    await userEvent.click(
      screen.getByRole('button', { name: /plan this day/i }),
    );

    const preview = await screen.findByRole('region', {
      name: 'Suggested order',
    });
    const stops = within(preview)
      .getAllByRole('listitem')
      .map((item) => item.textContent);

    expect(stops).toEqual(['1place-1around 9:30 am', '2place-0around 1 pm']);
    expect(
      within(preview).getByText('Starts at place-1 and ends at place-0.'),
    ).toBeTruthy();

    await userEvent.click(
      within(preview).getByRole('button', { name: 'Dismiss' }),
    );

    expect(
      screen.queryByRole('region', { name: 'Suggested order' }),
    ).toBeNull();
  });

  it('applies the suggested order and closes the preview', async () => {
    vi.mocked(fetchDayPlan).mockResolvedValue({
      order: [
        { id: 'place-1', time: '09:30' },
        { id: 'place-0', time: '13:00' },
      ],
      reason: 'Starts at place-1 and ends at place-0.',
    });
    renderPlanner(2);

    await userEvent.click(
      screen.getByRole('button', { name: /plan this day/i }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Apply this order' }),
    );

    expect(reorderDay).toHaveBeenCalledWith(1, ['place-1', 'place-0']);
    expect(
      screen.queryByRole('region', { name: 'Suggested order' }),
    ).toBeNull();
  });

  it('turns Apply off and asks to plan again when the day has changed', async () => {
    vi.mocked(fetchDayPlan).mockResolvedValue({
      order: [
        { id: 'place-1', time: '09:30' },
        { id: 'place-0', time: '13:00' },
      ],
      reason: 'Starts at place-1 and ends at place-0.',
    });
    const { rerender } = renderPlanner(2);

    await userEvent.click(
      screen.getByRole('button', { name: /plan this day/i }),
    );
    await screen.findByRole('region', { name: 'Suggested order' });
    rerender(<DayPlanner day={buildDay(3)} startDate="2026-12-28" />);

    expect(
      screen.getByRole<HTMLButtonElement>('button', {
        name: 'Apply this order',
      }).disabled,
    ).toBe(true);
    expect(screen.getByText('This day changed. Plan it again.')).toBeTruthy();
  });

  it('keeps the preview open with a message when the order cannot be saved', async () => {
    reorderDay.mockResolvedValue(false);
    vi.mocked(fetchDayPlan).mockResolvedValue({
      order: [
        { id: 'place-1', time: '09:30' },
        { id: 'place-0', time: '13:00' },
      ],
      reason: 'Starts at place-1 and ends at place-0.',
    });
    renderPlanner(2);

    await userEvent.click(
      screen.getByRole('button', { name: /plan this day/i }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Apply this order' }),
    );

    expect(
      await screen.findByText('The new order couldn’t be saved. Try again.'),
    ).toBeTruthy();
    expect(
      screen.getByRole('region', { name: 'Suggested order' }),
    ).toBeTruthy();
  });
});
