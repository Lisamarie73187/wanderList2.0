import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Rating } from './index.tsx';

const meta = {
  title: 'UI/Rating',
  component: Rating,
  args: { value: 4.8, reviewCount: 1690 },
} satisfies Meta<typeof Rating>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutReviewCount: Story = {
  args: { reviewCount: null },
};

export const LowRating: Story = {
  args: { value: 2.3, reviewCount: 12 },
};

export const Compact: Story = {
  args: { variant: 'compact' },
};
