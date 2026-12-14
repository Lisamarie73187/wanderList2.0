import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { BaseButton } from './index.tsx';

const meta = {
  title: 'UI/Buttons/BaseButton',
  component: BaseButton,
  tags: ['autodocs'],
  args: {
    text: 'Save trip',
    onClick: fn(),
    className: '',
    isLoading: false,
    disabled: false,
  },
  argTypes: {
    className: { table: { disable: true } },
  },
} satisfies Meta<typeof BaseButton>;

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
  render: ({ onClick, className }) => (
    <>
      <BaseButton text="Default" onClick={onClick} className={className} />{' '}
      <BaseButton
        text="Loading"
        onClick={onClick}
        className={className}
        isLoading
      />{' '}
      <BaseButton
        text="Disabled"
        onClick={onClick}
        className={className}
        disabled
      />
    </>
  ),
};
