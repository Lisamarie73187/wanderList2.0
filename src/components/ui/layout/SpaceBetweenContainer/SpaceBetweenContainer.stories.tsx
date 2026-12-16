import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Body } from '../../text/Body/index.tsx';
import { SpaceBetweenContainer } from './index.tsx';

const meta = {
  title: 'UI/Layout/SpaceBetweenContainer',
  component: SpaceBetweenContainer,
  args: {
    children: (
      <>
        <Body text="Left" />
        <Body text="Right" />
      </>
    ),
  },
} satisfies Meta<typeof SpaceBetweenContainer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
