import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { SuggestionGroup } from '../../../../../../../types/dayPlan.ts';
import { DayPlanSuggestions } from './index.tsx';

const groups: SuggestionGroup[] = [
  {
    gap: 'Lunch after Bar Hill Trail',
    rows: [
      {
        id: 'g1',
        name: 'Pizza Barn',
        placeType: 'Restaurant',
        rating: 4.7,
        reviewCount: 1200,
        website: null,
        reason: 'Wood-fired pizza near the trail.',
        photoSrc: '/api/places/g1/photo',
        isChosen: false,
      },
    ],
  },
];

describe('DayPlanSuggestions', () => {
  it('lists each gap with its places, nothing chosen yet', () => {
    render(<DayPlanSuggestions groups={groups} onToggle={vi.fn()} />);

    expect(
      screen.getByRole('heading', { name: 'Lunch after Bar Hill Trail' }),
    ).toBeTruthy();
    expect(
      screen
        .getByRole('button', { name: 'Add Pizza Barn to your day' })
        .getAttribute('aria-pressed'),
    ).toBe('false');
    expect(screen.getByRole('heading', { name: 'Pizza Barn' })).toBeTruthy();
    expect(screen.getByText('Wood-fired pizza near the trail.')).toBeTruthy();
    expect(screen.getByText('(1,200)')).toBeTruthy();
  });

  it('passes the chosen place along', async () => {
    const onToggle = vi.fn();

    render(<DayPlanSuggestions groups={groups} onToggle={onToggle} />);
    await userEvent.click(
      screen.getByRole('button', { name: 'Add Pizza Barn to your day' }),
    );

    expect(onToggle).toHaveBeenCalledWith('g1');
  });

  it('offers to remove a place that is already chosen', () => {
    const chosen = [
      { ...groups[0], rows: [{ ...groups[0].rows[0], isChosen: true }] },
    ];

    render(<DayPlanSuggestions groups={chosen} onToggle={vi.fn()} />);

    expect(
      screen
        .getByRole('button', { name: 'Remove Pizza Barn from your day' })
        .getAttribute('aria-pressed'),
    ).toBe('true');
  });

  it('links to the place website in a new tab', () => {
    const withSite = [
      {
        ...groups[0],
        rows: [{ ...groups[0].rows[0], website: 'https://pizzabarn.com' }],
      },
    ];

    render(<DayPlanSuggestions groups={withSite} onToggle={vi.fn()} />);
    const link = screen.getByRole('link', { name: 'Website' });

    expect(link.getAttribute('href')).toBe('https://pizzabarn.com');
    expect(link.getAttribute('target')).toBe('_blank');
  });

  it('has no website link when the place has none', () => {
    render(<DayPlanSuggestions groups={groups} onToggle={vi.fn()} />);

    expect(screen.queryByRole('link', { name: 'Website' })).toBeNull();
  });

  it('shows nothing when the day has no gaps', () => {
    const { container } = render(
      <DayPlanSuggestions groups={[]} onToggle={vi.fn()} />,
    );

    expect(container.innerHTML).toBe('');
  });
});
