import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { ExploreResult } from '../../../../types/exploreResult.ts';
import type { ExploreStatus } from '../../useExplorePlaces.ts';
import { ExploreResults } from './index.tsx';

const place = (id: string, name: string): ExploreResult => ({
  googlePlaceId: id,
  name,
  address: '1 Main St',
  rating: 4.5,
  reviewCount: 320,
  website: null,
  primaryType: 'restaurant',
  placeType: 'Restaurant',
  summary: null,
  lat: 32.7,
  lng: -117.2,
  photoSrc: null,
});

const renderResults = (status: ExploreStatus, places: ExploreResult[] = []) => {
  const onRetry = vi.fn();
  const onAdd = vi.fn();
  const onSelect = vi.fn();

  render(
    <ExploreResults
      status={status}
      places={places}
      selectedId={null}
      addedIds={new Set(['b'])}
      reasonById={{ a: 'Cozy spot on Main St.' }}
      areReasonsLoading={false}
      onSelect={onSelect}
      onAdd={onAdd}
      onRetry={onRetry}
    />,
  );

  return { onRetry, onAdd, onSelect };
};

describe('ExploreResults', () => {
  it('shows nothing before a search', () => {
    renderResults('idle');

    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('shows a loading hint while searching', () => {
    renderResults('loading');

    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.getByText(/searching this area/i)).toBeTruthy();
  });

  it('shows a friendly error and retries', async () => {
    const { onRetry } = renderResults('error');

    expect(screen.getByText(/couldn.t search/i)).toBeTruthy();

    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('says when nothing was found', () => {
    renderResults('empty');

    expect(screen.queryByRole('list')).toBeNull();
    expect(screen.getByText(/no places/i)).toBeTruthy();
  });

  it('lists the places with their reasons and added state', () => {
    renderResults('ready', [place('a', 'Bean There'), place('b', 'Cafe Two')]);

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByText('Cozy spot on Main St.')).toBeTruthy();
    expect(screen.getAllByRole('button', { name: 'Add to day' })).toHaveLength(
      1,
    );
    expect(screen.getByRole('button', { name: 'Added' })).toBeTruthy();
  });

  it('passes the chosen place to the add and select handlers', async () => {
    const first = place('a', 'Bean There');
    const { onAdd, onSelect } = renderResults('ready', [first]);

    await userEvent.click(screen.getByRole('button', { name: 'Add to day' }));
    await userEvent.click(screen.getByRole('button', { name: 'Bean There' }));

    expect(onAdd).toHaveBeenCalledWith(first);
    expect(onSelect).toHaveBeenCalledWith('a');
  });
});
