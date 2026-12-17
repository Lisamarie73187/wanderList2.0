import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Body } from '../../text/Body/index.tsx';
import { SectionHeading } from '../../text/SectionHeading/index.tsx';
import { Section } from './index.tsx';

const meta = {
  title: 'UI/Layout/Section',
  component: Section,
  args: {
    labelledBy: 'story-section-title',
    children: (
      <>
        <SectionHeading text="Upcoming trips" id="story-section-title" />
        <Body text="The heading names the section for screen readers." />
      </>
    ),
  },
} satisfies Meta<typeof Section>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithDivider: Story = {
  args: { hasDivider: true },
};
