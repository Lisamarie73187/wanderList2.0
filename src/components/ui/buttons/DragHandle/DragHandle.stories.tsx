import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { DragHandle } from './index.tsx';

const meta = {
  title: 'UI/Buttons/DragHandle',
  component: DragHandle,
  tags: ['autodocs'],
  args: {
    label: 'Drag Red Hills Market, number 2',
    describedBy: 'drag-instructions',
    isActive: false,
    isDisabled: false,
    onPointerDown: fn(),
    onKeyDown: fn(),
  },
} satisfies Meta<typeof DragHandle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Active: Story = {
  args: { isActive: true },
};

export const Disabled: Story = {
  args: { isDisabled: true },
};
