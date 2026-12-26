import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { SuggestionsStatus } from '../../useAiSuggestions.ts';
import { SuggestionsBody } from './index.tsx';

const renderBody = (status: SuggestionsStatus) => {
  const onRetry = vi.fn();
  const onSelectCategory = vi.fn();
  const onSearch = vi.fn();

  const view = render(
    <SuggestionsBody
      status={status}
      categories={[{ label: 'Beaches', query: 'beaches', photoSrc: null }]}
      onSelectCategory={onSelectCategory}
      onSearch={onSearch}
      onRetry={onRetry}
    />,
  );

  return { ...view, onRetry, onSelectCategory, onSearch };
};

describe('SuggestionsBody', () => {
  it('waits for a button press before asking for ideas', async () => {
    const { onSearch } = renderBody('idle');

    expect(screen.getByText(/get category ideas/i)).toBeTruthy();
    expect(onSearch).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: 'Explore here' }));

    expect(onSearch).toHaveBeenCalledTimes(1);
  });

  it('hides the Explore here button once ideas are loading or shown', () => {
    renderBody('ready');

    expect(screen.queryByRole('button', { name: 'Explore here' })).toBeNull();
  });

  it('shows the tile skeleton as a two column grid while loading', () => {
    const { container } = renderBody('loading');

    expect(container.querySelector('[data-columns="2"]')).not.toBeNull();
    expect(screen.queryByRole('list')).toBeNull();
  });

  it('shows a friendly error and retries', async () => {
    const { onRetry } = renderBody('error');

    await userEvent.click(screen.getByRole('button', { name: 'Try again' }));

    expect(screen.getByText(/couldn.t get suggestions/i)).toBeTruthy();
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('lists the categories when ready', () => {
    renderBody('ready');

    expect(screen.getByRole('button', { name: 'Beaches' })).toBeTruthy();
  });
});
