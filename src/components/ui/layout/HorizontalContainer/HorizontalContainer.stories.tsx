import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Body } from '../../text/Body/index.tsx';
import { HorizontalContainer } from './index.tsx';

const meta = {
  title: 'UI/Layout/HorizontalContainer',
  component: HorizontalContainer,
  args: {
    children: (
      <>
        <Body text="Left" />
        <Body text="Right" />
      </>
    ),
  },
} satisfies Meta<typeof HorizontalContainer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const LargeGap: Story = {
  args: { gap: 'lg' },
};
