import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { CloseButton } from './index.tsx';

const meta = {
  title: 'UI/Buttons/CloseButton',
  component: CloseButton,
  tags: ['autodocs'],
  args: {
    label: 'Close details',
    onClick: fn(),
    isOverlay: false,
  },
} satisfies Meta<typeof CloseButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
