import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Body } from '../../text/Body/index.tsx';
import { Card } from './index.tsx';

const meta = {
  title: 'UI/Layout/Card',
  component: Card,
  args: { children: <Body text="Anything can go inside a card." /> },
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Large: Story = { args: { size: 'lg' } };

export const Flush: Story = { args: { size: 'none' } };
