import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Body } from '../../text/Body/index.tsx';
import { PageWrapper } from './index.tsx';

const meta = {
  title: 'UI/Layout/PageWrapper',
  component: PageWrapper,
  parameters: { layout: 'fullscreen' },
  args: {
    children: <Body text="Page content sits in a centered column." />,
  },
} satisfies Meta<typeof PageWrapper>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const BackgroundColor: Story = {
  args: { background: 'background' },
};
