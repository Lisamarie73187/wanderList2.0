import type { Meta, StoryObj } from '@storybook/react-vite';
import { SectionHeading } from './index.tsx';

const meta = {
  title: 'UI/Text/SectionHeading',
  component: SectionHeading,
  tags: ['autodocs'],
  args: { text: 'Upcoming trips' },
} satisfies Meta<typeof SectionHeading>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LongText: Story = {
  args: {
    text: 'A much longer heading that shows how the text wraps onto a second line',
  },
};

export const DayPill: Story = {
  args: { text: 'Day 1', colorIndex: 1 },
};
