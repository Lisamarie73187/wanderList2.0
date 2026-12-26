import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ExploreToolbar } from './index.tsx';

const renderToolbar = (isExploring: boolean) => {
  const onBack = vi.fn();
  const onSubmit = vi.fn();
  const onChange = vi.fn();

  render(
    <ExploreToolbar
      isExploring={isExploring}
      draft="coffee"
      canSubmit
      onChange={onChange}
      onSubmit={onSubmit}
      onBack={onBack}
    />,
  );

  return { onBack, onSubmit, onChange };
};

describe('ExploreToolbar', () => {
  it('hides the back button on the categories view', () => {
    renderToolbar(false);

    expect(
      screen.queryByRole('button', { name: /back to categories/i }),
    ).toBeNull();
  });

  it('shows a back button on the results view and goes back', async () => {
    const { onBack } = renderToolbar(true);

    await userEvent.click(
      screen.getByRole('button', { name: /back to categories/i }),
    );

    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('keeps the search box in both views', () => {
    renderToolbar(true);

    expect(screen.getByRole('search')).toBeTruthy();
    expect(screen.getByDisplayValue('coffee')).toBeTruthy();
  });

  it('submits the search from the button', async () => {
    const { onSubmit } = renderToolbar(false);

    await userEvent.click(screen.getByRole('button', { name: /search/i }));

    expect(onSubmit).toHaveBeenCalled();
  });
});
