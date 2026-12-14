import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { PrimaryButton } from './index.tsx';

const meta = {
  title: 'UI/Buttons/PrimaryButton',
  component: PrimaryButton,
  tags: ['autodocs'],
  args: {
    text: 'Save trip',
    onClick: fn(),
    isLoading: false,
    disabled: false,
  },
} satisfies Meta<typeof PrimaryButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Loading: Story = {
  args: { isLoading: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};

export const AllStates: Story = {
  render: ({ onClick }) => (
    <>
      <PrimaryButton text="Default" onClick={onClick} />{' '}
      <PrimaryButton text="Loading" onClick={onClick} isLoading />{' '}
      <PrimaryButton text="Disabled" onClick={onClick} disabled />
    </>
  ),
};
