import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { CategoryTile } from '../../../../types/suggestionCategory.ts';
import { CategoryList } from './index.tsx';

const categories: CategoryTile[] = [
  { label: 'Beaches', query: 'beaches', photoSrc: null },
  { label: 'Hiking trails', query: 'hiking trails', photoSrc: null },
];

describe('CategoryList', () => {
  it('shows a tile for each category', () => {
    render(<CategoryList categories={categories} onSelect={vi.fn()} />);

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByRole('button', { name: 'Beaches' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Hiking trails' })).toBeTruthy();
  });

  it('hands back the whole category that was clicked', async () => {
    const onSelect = vi.fn();
    render(<CategoryList categories={categories} onSelect={onSelect} />);

    await userEvent.click(
      screen.getByRole('button', { name: 'Hiking trails' }),
    );

    expect(onSelect).toHaveBeenCalledWith(categories[1]);
  });
});
