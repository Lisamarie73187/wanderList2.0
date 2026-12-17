import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { SearchInput } from './index.tsx';

const meta = {
  title: 'UI/Inputs/SearchInput',
  component: SearchInput,
  tags: ['autodocs'],
  args: {
    id: 'story-search',
    label: 'Search for a place',
    value: '',
    placeholder: 'Search for a place',
    listboxId: 'story-search-list',
    isExpanded: false,
    onChange: () => undefined,
    onKeyDown: () => undefined,
  },
} satisfies Meta<typeof SearchInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const WithText: Story = {
  args: { value: 'Red Hills Market' },
};
