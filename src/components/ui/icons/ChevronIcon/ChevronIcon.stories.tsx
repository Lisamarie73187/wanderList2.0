import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ChevronIcon } from './index.tsx';

const meta = {
  title: 'UI/Icons/ChevronIcon',
  component: ChevronIcon,
} satisfies Meta<typeof ChevronIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
