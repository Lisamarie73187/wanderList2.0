import type { ReactNode } from 'react';
import './Section.css';

export interface SectionProps {
  labelledBy: string;
  children: ReactNode;
  hasDivider?: boolean;
}

export const Section = ({
  labelledBy,
  children,
  hasDivider = false,
}: SectionProps) => (
  <section
    className="section"
    aria-labelledby={labelledBy}
    data-divider={hasDivider}
  >
    {children}
  </section>
);
