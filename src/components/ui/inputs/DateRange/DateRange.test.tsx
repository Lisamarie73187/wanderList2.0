import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { DateRange } from './index.tsx';

const START_DATE = '2027-04-10';

const DateRangeHarness = () => {
  const [startDate, setStartDate] = useState(START_DATE);
  const [endDate, setEndDate] = useState('');

  const handleChange = (nextStartDate: string, nextEndDate: string) => {
    setStartDate(nextStartDate);
    setEndDate(nextEndDate);
  };

  return (
    <DateRange
      id="trip-dates"
      label="Trip dates"
      startDate={startDate}
      endDate={endDate}
      onChange={handleChange}
    />
  );
};

const openCalendar = async () => {
  const user = userEvent.setup();
  render(<DateRangeHarness />);
  const trigger = screen.getByRole('button', { name: /^Trip dates/ });
  await user.click(trigger);

  return { user, trigger };
};

describe('DateRange', () => {
  it('sets the end date with the second pick', async () => {
    const { user, trigger } = await openCalendar();

    await user.click(screen.getByRole('button', { name: /April 17th, 2027/ }));

    expect(trigger.textContent).toBe('Apr 10, 2027 – Apr 17, 2027');
  });

  it('starts again when the pick is before the start date', async () => {
    const { user, trigger } = await openCalendar();

    await user.click(screen.getByRole('button', { name: /April 5th, 2027/ }));

    expect(trigger.textContent).toBe('From Apr 5, 2027');
  });

  it('closes on Escape and returns focus to the field', async () => {
    const { user, trigger } = await openCalendar();

    await user.keyboard('{Escape}');

    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});
