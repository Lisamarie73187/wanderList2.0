import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Photo } from './index.tsx';

const SAMPLE_PHOTO =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="%2320b2aa"/><stop offset="1" stop-color="%23ef476f"/></linearGradient></defs><rect width="640" height="360" fill="url(%23g)"/></svg>';
const BROKEN_PHOTO = '/this-image-does-not-exist.jpg';

const meta = {
  title: 'UI/Photo',
  component: Photo,
  tags: ['autodocs'],
  args: { src: SAMPLE_PHOTO },
} satisfies Meta<typeof Photo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithPhoto: Story = {};

export const Empty: Story = {
  args: { src: null },
};

export const FailedToLoad: Story = {
  args: { src: BROKEN_PHOTO },
};

export const Fill: Story = {
  args: { fit: 'fill' },
};
