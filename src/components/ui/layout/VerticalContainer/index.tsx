import type { ReactNode } from 'react';
import './VerticalContainer.css';

export interface VerticalContainerProps {
  children: ReactNode;
}

export const VerticalContainer = ({ children }: VerticalContainerProps) => (
  <div className="vertical-container">{children}</div>
);
