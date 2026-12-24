import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Icon } from './index.tsx';

const meta = {
  title: 'UI/Icons/Icon',
  component: Icon,
  args: { name: 'globe' },
} satisfies Meta<typeof Icon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Trash: Story = {
  args: { name: 'trash' },
};

export const Search: Story = {
  args: { name: 'search' },
};
