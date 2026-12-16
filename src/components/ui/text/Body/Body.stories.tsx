import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Body } from './index.tsx';

const meta = {
  title: 'UI/Text/Body',
  component: Body,
  tags: ['autodocs'],
  args: { text: 'Lisbon, Portugal', isMuted: false },
} satisfies Meta<typeof Body>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Muted: Story = {
  args: { isMuted: true },
};
