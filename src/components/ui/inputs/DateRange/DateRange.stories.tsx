import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { DateRange } from './index.tsx';

interface DateRangeDemoProps {
  initialStartDate: string;
  initialEndDate: string;
}

// DateRange is controlled, so the story has to hold the chosen dates.
const DateRangeDemo = ({
  initialStartDate,
  initialEndDate,
}: DateRangeDemoProps) => {
  const [startDate, setStartDate] = useState(initialStartDate);
  const [endDate, setEndDate] = useState(initialEndDate);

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

const meta = {
  title: 'UI/Inputs/DateRange',
  component: DateRangeDemo,
  args: { initialStartDate: '', initialEndDate: '' },
} satisfies Meta<typeof DateRangeDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const StartDateOnly: Story = {
  args: { initialStartDate: '2027-04-10' },
};

export const WithRange: Story = {
  args: { initialStartDate: '2027-04-10', initialEndDate: '2027-04-17' },
};
