import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DayPlanError } from './index.tsx';

describe('DayPlanError', () => {
  it.each(['failed', 'rate_limited'] as const)(
    'offers Try again after a %s failure',
    async (failure) => {
      const onRetry = vi.fn();

      render(<DayPlanError failure={failure} onRetry={onRetry} />);
      await userEvent.click(screen.getByRole('button', { name: 'Try again' }));

      expect(onRetry).toHaveBeenCalledTimes(1);
    },
  );

  it('offers no Try again once today’s allowance is spent', () => {
    render(<DayPlanError failure="allowance_spent" onRetry={vi.fn()} />);

    expect(screen.queryByRole('button', { name: 'Try again' })).toBeNull();
  });
});
