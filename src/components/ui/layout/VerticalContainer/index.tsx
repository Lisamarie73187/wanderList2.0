import type { ReactNode } from 'react';
import './VerticalContainer.css';

type VerticalContainerGap = 'sm' | 'md';

export interface VerticalContainerProps {
  children: ReactNode;
  gap?: VerticalContainerGap;
}

export const VerticalContainer = ({
  children,
  gap = 'md',
}: VerticalContainerProps) => (
  <div className="vertical-container" data-gap={gap}>
    {children}
  </div>
);
