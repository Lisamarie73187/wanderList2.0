import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Pill } from './index.tsx';

const meta = {
  title: 'UI/Pill',
  component: Pill,
  tags: ['autodocs'],
  args: { text: '5 days · 4 nights' },
} satisfies Meta<typeof Pill>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
