import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { NumberBadge } from './index.tsx';

const meta = {
  title: 'UI/NumberBadge',
  component: NumberBadge,
  tags: ['autodocs'],
  args: { number: 1, colorIndex: 0 },
  argTypes: {
    colorIndex: { control: { type: 'number', min: 0, max: 3 } },
  },
} satisfies Meta<typeof NumberBadge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Pink: Story = {};

export const Teal: Story = {
  args: { colorIndex: 1 },
};

export const Orange: Story = {
  args: { colorIndex: 2 },
};

export const Yellow: Story = {
  args: { colorIndex: 3 },
};

export const TwoDigits: Story = {
  args: { number: 12 },
};
