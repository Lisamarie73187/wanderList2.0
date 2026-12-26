import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from './index.tsx';

const meta = {
  title: 'UI/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  args: { size: 'card', rows: 1 },
  argTypes: {
    rows: { control: { type: 'number', min: 1, max: 10 } },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Card: Story = {};

export const Title: Story = {
  args: { size: 'title' },
};

export const Line: Story = {
  args: { size: 'line' },
};

export const TwoColumns: Story = {
  args: { rows: 4, columns: 2 },
};

export const MultipleRows: Story = {
  args: { rows: 3 },
};
