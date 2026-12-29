import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AiRequestError } from '../../../../../services/aiRequestError.ts';
import { fetchDayPlan } from '../../../../../services/dayPlan.ts';
import { createPlace } from '../../../../../test/createPlace.ts';
import { createQueryWrapper } from '../../../../../test/createQueryWrapper.tsx';
import { groupPlacesByDay } from '../../../../../utils/groupPlacesByDay.ts';
import { DayPlanner } from './index.tsx';

vi.mock('../../../../../services/dayPlan.ts', () => ({
  fetchDayPlan: vi.fn(),
}));

const renderPlanner = (stopCount: number) => {
  const places = Array.from({ length: stopCount }, (_, index) =>
    createPlace(`place-${index}`, 1, index),
  );
  const [day] = groupPlacesByDay(places);

  return render(<DayPlanner day={day} startDate="2026-12-28" />, {
    wrapper: createQueryWrapper(),
  });
};

beforeEach(() => {
  vi.resetAllMocks();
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
});
