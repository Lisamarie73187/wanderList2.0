import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { Select, type SelectOption } from './index.tsx';

const OPTIONS: SelectOption[] = [
  { value: '1', label: '1 star' },
  { value: '2', label: '2 stars' },
  { value: '3', label: '3 stars' },
];

const SelectDemo = () => {
  const [value, setValue] = useState('');

  return (
    <Select
      id="story-select"
      label="Rate this place"
      value={value}
      options={OPTIONS}
      placeholder="Choose a rating"
      onChange={setValue}
    />
  );
};

const meta = {
  title: 'UI/Inputs/Select',
  component: SelectDemo,
} satisfies Meta<typeof SelectDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
