import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CloseIcon } from './index.tsx';

const meta = {
  title: 'UI/Icons/CloseIcon',
  component: CloseIcon,
} satisfies Meta<typeof CloseIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
