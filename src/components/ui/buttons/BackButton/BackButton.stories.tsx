import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { BackButton } from './index.tsx';

const meta = {
  title: 'UI/Buttons/BackButton',
  component: BackButton,
  tags: ['autodocs'],
  args: {
    text: 'Back to categories',
    onClick: fn(),
  },
} satisfies Meta<typeof BackButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
