import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Body } from '../../text/Body/index.tsx';
import { VerticalContainer } from './index.tsx';

const meta = {
  title: 'UI/Layout/VerticalContainer',
  component: VerticalContainer,
  args: {
    children: (
      <>
        <Body text="First line" />
        <Body text="Second line" />
        <Body text="Third line" />
      </>
    ),
  },
} satisfies Meta<typeof VerticalContainer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SmallGap: Story = {
  args: { gap: 'sm' },
};
