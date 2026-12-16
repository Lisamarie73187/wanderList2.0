import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { StarIcon } from './index.tsx';

const meta = {
  title: 'UI/Icons/StarIcon',
  component: StarIcon,
} satisfies Meta<typeof StarIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Filled: Story = {
  args: { isFilled: true },
};
