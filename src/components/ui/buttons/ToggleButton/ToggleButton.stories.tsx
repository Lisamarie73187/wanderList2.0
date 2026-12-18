import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { ToggleButton } from './index.tsx';

const meta = {
  title: 'UI/Buttons/ToggleButton',
  component: ToggleButton,
  tags: ['autodocs'],
  args: { text: 'Show route', icon: 'route', isOn: false, onToggle: fn() },
} satisfies Meta<typeof ToggleButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Off: Story = {};

export const On: Story = {
  args: { isOn: true },
};
