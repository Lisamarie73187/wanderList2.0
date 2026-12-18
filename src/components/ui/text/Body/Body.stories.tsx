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

export const Clamped: Story = {
  args: {
    text: 'Sprawling 189,000-acre preserve featuring valleys, mountains, wooded paths, reservoirs and campsites. Long text is cut off after two lines so cards stay a similar height.',
    isClamped: true,
  },
};

export const Truncated: Story = {
  args: {
    text: 'National park · Parc national du Mont-Tremblant, Lac-Supérieur, Québec, Canada',
    isTruncated: true,
  },
};

export const Small: Story = {
  args: { size: 'sm' },
};
