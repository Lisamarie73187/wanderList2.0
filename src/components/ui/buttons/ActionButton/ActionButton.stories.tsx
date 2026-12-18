import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { ActionButton } from './index.tsx';

const meta = {
  title: 'UI/Buttons/ActionButton',
  component: ActionButton,
  tags: ['autodocs'],
  args: { text: 'Add travel details', onClick: fn(), icon: 'plus' },
} satisfies Meta<typeof ActionButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const OutlinePrimary: Story = {
  args: { variant: 'outline' },
};

export const DangerText: Story = {
  args: { text: 'Delete place', icon: 'trash', tone: 'danger' },
};

export const OutlineNeutral: Story = {
  args: {
    text: 'Cancel',
    icon: undefined,
    tone: 'neutral',
    variant: 'outline',
  },
};
