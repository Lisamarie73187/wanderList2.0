import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CategoryIcon } from './index.tsx';

const meta = {
  title: 'UI/Icons/CategoryIcon',
  component: CategoryIcon,
  tags: ['autodocs'],
  args: { category: 'hiking' },
} satisfies Meta<typeof CategoryIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Hiking: Story = {};

export const Coffee: Story = {
  args: { category: 'coffee' },
};

export const Wineries: Story = {
  args: { category: 'wineries' },
};

export const Other: Story = {
  args: { category: 'other' },
};
