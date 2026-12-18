import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ChipLink } from './index.tsx';

const meta = {
  title: 'UI/Links/ChipLink',
  component: ChipLink,
  tags: ['autodocs'],
  args: {
    text: 'Website',
    href: 'https://example.com',
    icon: 'globe',
    isExternal: true,
  },
} satisfies Meta<typeof ChipLink>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Call: Story = {
  args: { text: 'Call', href: 'tel:5551234', icon: 'phone', isExternal: false },
};
