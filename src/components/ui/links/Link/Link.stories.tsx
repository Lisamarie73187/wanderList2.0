import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Link } from './index.tsx';

const meta = {
  title: 'UI/Links/Link',
  component: Link,
  tags: ['autodocs'],
  args: { text: 'Cancel', href: '/', isButton: false },
} satisfies Meta<typeof Link>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AsButton: Story = {
  args: { text: 'New trip', isButton: true },
};
