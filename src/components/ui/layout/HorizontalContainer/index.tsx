import type { ReactNode } from 'react';
import './HorizontalContainer.css';

export interface HorizontalContainerProps {
  children: ReactNode;
}

export const HorizontalContainer = ({ children }: HorizontalContainerProps) => (
  <div className="horizontal-container">{children}</div>
);
