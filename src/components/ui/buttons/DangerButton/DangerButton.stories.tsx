import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { DangerButton } from './index.tsx';

const meta = {
  title: 'UI/Buttons/DangerButton',
  component: DangerButton,
  tags: ['autodocs'],
  args: {
    text: 'Delete place',
    onClick: fn(),
    isLoading: false,
    disabled: false,
  },
} satisfies Meta<typeof DangerButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Loading: Story = {
  args: { isLoading: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};
