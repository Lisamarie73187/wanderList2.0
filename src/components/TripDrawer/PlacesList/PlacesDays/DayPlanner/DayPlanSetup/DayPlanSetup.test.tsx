import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DayPlanSetup } from './index.tsx';

const rows = [
  { id: 'hotel', number: 1, name: 'Hood River Inn', isFixed: true },
  { id: 'park', number: 2, name: 'Bar Hill Trail', isFixed: false },
];

describe('DayPlanSetup', () => {
  it('shows a switch for each stop, named after the stop', () => {
    render(
      <DayPlanSetup
        rows={rows}
        colorIndex={0}
        canPlan
        onToggle={vi.fn()}
        onPlan={vi.fn()}
        onCancel={vi.fn()}
      />,
    );

    expect(
      screen
        .getByRole('switch', { name: 'Hood River Inn' })
        .getAttribute('aria-checked'),
    ).toBe('true');
    expect(
      screen
        .getByRole('switch', { name: 'Bar Hill Trail' })
        .getAttribute('aria-checked'),
    ).toBe('false');
  });

  it('passes the stop, the plan and the cancel choices along', async () => {
    const onToggle = vi.fn();
    const onPlan = vi.fn();
    const onCancel = vi.fn();

    render(
      <DayPlanSetup
        rows={rows}
        colorIndex={0}
        canPlan
        onToggle={onToggle}
        onPlan={onPlan}
        onCancel={onCancel}
      />,
    );

    await userEvent.click(
      screen.getByRole('switch', { name: 'Bar Hill Trail' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'Plan it' }));
    await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));

    expect(onToggle).toHaveBeenCalledWith('park');
    expect(onPlan).toHaveBeenCalledTimes(1);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('turns Plan it off when too few stops can move', () => {
    render(
      <DayPlanSetup
        rows={rows}
        colorIndex={0}
        canPlan={false}
        onToggle={vi.fn()}
        onPlan={vi.fn()}
        onCancel={vi.fn()}
      />,
    );

    expect(
      screen.getByRole<HTMLButtonElement>('button', { name: 'Plan it' })
        .disabled,
    ).toBe(true);
  });
});
