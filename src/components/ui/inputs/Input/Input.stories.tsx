import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Input, type InputProps } from './index.tsx';

interface InputDemoProps {
  label: string;
  type: InputProps['type'];
  initialValue: string;
  error?: string;
}

const InputDemo = ({ label, type, initialValue, error }: InputDemoProps) => {
  const [value, setValue] = useState(initialValue);

  return (
    <Input
      id="story-input"
      label={label}
      type={type}
      value={value}
      onChange={setValue}
      error={error}
    />
  );
};

const meta = {
  title: 'UI/Inputs/Input',
  component: InputDemo,
  args: { label: 'Trip name', type: 'text', initialValue: '' },
} satisfies Meta<typeof InputDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Password: Story = {
  args: { label: 'Password', type: 'password', initialValue: 'secret1' },
};

export const Filled: Story = {
  args: { initialValue: 'Spring in Lisbon' },
};

export const WithError: Story = {
  args: { error: 'Enter a trip name.' },
};

export const Textarea: Story = {
  args: { label: 'Notes', type: 'textarea' },
};
