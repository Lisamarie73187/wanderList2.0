import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { ActionMenu } from './index.tsx';

const meta = {
  title: 'UI/Buttons/ActionMenu',
  component: ActionMenu,
  tags: ['autodocs'],
  args: {
    label: 'Trip options',
    items: [
      { id: 'edit', label: 'Edit', onSelect: fn() },
      { id: 'delete', label: 'Delete', onSelect: fn(), isDanger: true },
    ],
  },
} satisfies Meta<typeof ActionMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
