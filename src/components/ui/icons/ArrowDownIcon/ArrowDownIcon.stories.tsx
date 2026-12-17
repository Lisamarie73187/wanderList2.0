import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { ArrowDownIcon } from './index.tsx';

const meta = {
  title: 'UI/Icons/ArrowDownIcon',
  component: ArrowDownIcon,
} satisfies Meta<typeof ArrowDownIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
