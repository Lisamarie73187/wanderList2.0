import type { ReactNode } from 'react';
import './SpaceBetweenContainer.css';

export interface SpaceBetweenContainerProps {
  children: ReactNode;
}

export const SpaceBetweenContainer = ({
  children,
}: SpaceBetweenContainerProps) => (
  <div className="space-between-container">{children}</div>
);
