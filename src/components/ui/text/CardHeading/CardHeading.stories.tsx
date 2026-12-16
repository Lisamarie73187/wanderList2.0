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
