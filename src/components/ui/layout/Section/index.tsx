import type { ReactNode } from 'react';

export interface SectionProps {
  labelledBy: string;
  children: ReactNode;
}

export const Section = ({ labelledBy, children }: SectionProps) => (
  <section aria-labelledby={labelledBy}>{children}</section>
);
