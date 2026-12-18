import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { PinIcon } from './index.tsx';

const meta = {
  title: 'UI/Icons/PinIcon',
  component: PinIcon,
} satisfies Meta<typeof PinIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
