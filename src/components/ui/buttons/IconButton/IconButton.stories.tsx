import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { IconButton } from './index.tsx';

const meta = {
  title: 'UI/Buttons/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  args: {
    label: 'Search',
    icon: 'search',
    onClick: fn(),
    disabled: false,
  },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Disabled: Story = {
  args: { disabled: true },
};

export const Fill: Story = {
  args: { fit: 'fill' },
};

export const Pressed: Story = {
  args: { label: 'Remove from your day', icon: 'check', isPressed: true },
};
