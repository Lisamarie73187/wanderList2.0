import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CalendarIcon } from './index.tsx';

const meta = {
  title: 'UI/Icons/CalendarIcon',
  component: CalendarIcon,
} satisfies Meta<typeof CalendarIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
