import type { ReactNode } from 'react';
import './HorizontalContainer.css';

type HorizontalContainerGap = 'md' | 'lg';

export interface HorizontalContainerProps {
  children: ReactNode;
  gap?: HorizontalContainerGap;
}

export const HorizontalContainer = ({
  children,
  gap = 'md',
}: HorizontalContainerProps) => (
  <div className="horizontal-container" data-gap={gap}>
    {children}
  </div>
);
