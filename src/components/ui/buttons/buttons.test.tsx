import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PrimaryButton, SecondaryButton } from '../index.ts';

const BUTTONS = [
  { name: 'PrimaryButton', Button: PrimaryButton, className: 'primary-button' },
  {
    name: 'SecondaryButton',
    Button: SecondaryButton,
    className: 'secondary-button',
  },
];

describe.each(BUTTONS)('$name', ({ Button, className }) => {
  const getButton = () =>
    screen.getByRole<HTMLButtonElement>('button', { name: 'Save' });

  it('renders its text with its own class and type="button"', () => {
    render(<Button text="Save" onClick={vi.fn()} />);

    expect(getButton().classList).toContain(className);
    expect(getButton().type).toBe('button');
  });

  it('responds to click, Enter and Space', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<Button text="Save" onClick={handleClick} />);

    await user.click(getButton());
    await user.keyboard('{Enter}');
    await user.keyboard(' ');

    expect(handleClick).toHaveBeenCalledTimes(3);
  });

  it.each([
    { disabled: true, isLoading: false },
    { disabled: false, isLoading: true },
  ])(
    'ignores interaction and leaves the tab order with %o',
    async ({ disabled, isLoading }) => {
      const user = userEvent.setup();
      const handleClick = vi.fn();
      render(
        <Button
          text="Save"
          onClick={handleClick}
          disabled={disabled}
          isLoading={isLoading}
        />,
      );

      await user.click(getButton());
      await user.tab();

      expect(getButton().disabled).toBe(true);
      expect(document.activeElement).not.toBe(getButton());
      expect(handleClick).not.toHaveBeenCalled();
    },
  );

  it('shows a spinner and keeps its text while loading', () => {
    render(<Button text="Save" onClick={vi.fn()} isLoading />);

    expect(getButton().querySelector('.base-button__spinner')).not.toBeNull();
    expect(getButton().classList).toContain('base-button--loading');
  });
});
