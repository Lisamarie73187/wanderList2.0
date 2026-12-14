import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { SecondaryButton } from './index.tsx';

const meta = {
  title: 'UI/Buttons/SecondaryButton',
  component: SecondaryButton,
  tags: ['autodocs'],
  args: {
    text: 'Save trip',
    onClick: fn(),
    isLoading: false,
    disabled: false,
  },
} satisfies Meta<typeof SecondaryButton>;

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
      <SecondaryButton text="Default" onClick={onClick} />{' '}
      <SecondaryButton text="Loading" onClick={onClick} isLoading />{' '}
      <SecondaryButton text="Disabled" onClick={onClick} disabled />
    </>
  ),
};
