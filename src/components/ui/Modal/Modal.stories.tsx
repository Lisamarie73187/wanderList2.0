import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Body } from '../text/Body/index.tsx';
import { Modal } from './index.tsx';

const meta = {
  title: 'UI/Modal',
  component: Modal,
  args: {
    title: 'Add to trip',
    isOpen: true,
    onClose: () => undefined,
    children: <Body text="Anything can go inside a modal." />,
  },
} satisfies Meta<typeof Modal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Open: Story = {};

export const Large: Story = {
  args: { size: 'lg', title: 'Review your day plan' },
};
