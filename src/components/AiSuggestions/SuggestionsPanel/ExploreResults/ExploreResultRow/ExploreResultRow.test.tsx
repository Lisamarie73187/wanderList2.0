import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { ExploreResult } from '../../../../../types/exploreResult.ts';
import { ExploreResultRow } from './index.tsx';

const place: ExploreResult = {
  googlePlaceId: 'abc',
  name: 'Bean There',
  address: '1 Main St',
  rating: 4.6,
  reviewCount: 320,
  website: null,
  primaryType: 'coffee_shop',
  placeType: 'Coffee shop',
  summary: null,
  lat: 32.7,
  lng: -117.2,
  photoSrc: null,
};

const renderRow = (
  overrides: Partial<{
    place: ExploreResult;
    isAdded: boolean;
    reason: string | null;
    isReasonLoading: boolean;
  }> = {},
) => {
  const onSelect = vi.fn();
  const onAdd = vi.fn();

  const view = render(
    <ul>
      <ExploreResultRow
        place={overrides.place ?? place}
        isSelected={false}
        isAdded={overrides.isAdded ?? false}
        reason={overrides.reason ?? null}
        isReasonLoading={overrides.isReasonLoading ?? false}
        onSelect={onSelect}
        onAdd={onAdd}
      />
    </ul>,
  );

  return { ...view, onSelect, onAdd };
};

describe('ExploreResultRow', () => {
  it('shows the name, type, rating and reason', () => {
    renderRow({ reason: 'Local roaster on Main St.' });

    expect(screen.getByRole('button', { name: 'Bean There' })).toBeTruthy();
    expect(screen.getByText('Coffee shop')).toBeTruthy();
    expect(screen.getByText('4.6')).toBeTruthy();
    expect(screen.getByText('Local roaster on Main St.')).toBeTruthy();
  });

  it('leaves out the type and rating when Google has none', () => {
    renderRow({ place: { ...place, placeType: null, rating: null } });

    expect(screen.queryByText('Coffee shop')).toBeNull();
    expect(screen.queryByText('4.6')).toBeNull();
  });

  it('selects the place from its name', async () => {
    const { onSelect } = renderRow();

    await userEvent.click(screen.getByRole('button', { name: 'Bean There' }));

    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it('adds the place with the Add to day button', async () => {
    const { onAdd } = renderRow();

    await userEvent.click(screen.getByRole('button', { name: 'Add to day' }));

    expect(onAdd).toHaveBeenCalledTimes(1);
  });

  it('shows a disabled Added button once the place is in the trip', () => {
    renderRow({ isAdded: true });

    const button = screen.getByRole<HTMLButtonElement>('button', {
      name: 'Added',
    });

    expect(button.disabled).toBe(true);
    expect(screen.queryByRole('button', { name: 'Add to day' })).toBeNull();
  });

  it('shows a loading line while the reason is loading', () => {
    const { container } = renderRow({ isReasonLoading: true });

    expect(container.querySelector('.skeleton--line')).not.toBeNull();
  });

  it('does not show the loading line once there is a reason', () => {
    const { container } = renderRow({
      isReasonLoading: true,
      reason: 'Local roaster on Main St.',
    });

    expect(container.querySelector('.skeleton--line')).toBeNull();
  });

  it('shows no loading line when nothing is loading', () => {
    const { container } = renderRow();

    expect(container.querySelector('.skeleton--line')).toBeNull();
  });
});
