import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CardHeading } from './index.tsx';

const meta = {
  title: 'UI/Text/CardHeading',
  component: CardHeading,
  tags: ['autodocs'],
  args: { text: 'Bryce Canyon National Park' },
} satisfies Meta<typeof CardHeading>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Selectable: Story = {
  args: { onSelect: () => undefined },
};

export const Selected: Story = {
  args: { onSelect: () => undefined, isSelected: true },
};

export const Truncated: Story = {
  args: {
    text: 'Parc national du Mont-Tremblant and the surrounding Laurentian lakes',
    isTruncated: true,
    onSelect: () => undefined,
  },
};
