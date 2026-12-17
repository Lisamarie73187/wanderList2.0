import type { ReactNode } from 'react';
import { Link, SpaceBetweenContainer } from '../ui/index.ts';
import './DashboardPanel.css';

interface DashboardPanelProps {
  children: ReactNode;
}

export const DashboardPanel = ({ children }: DashboardPanelProps) => (
  <aside className="dashboard__panel">
    <header className="dashboard__header">
      <SpaceBetweenContainer>
        <h1 className="dashboard__title">wanderlist.</h1>
        <Link text="Back to trips" href="/" />
      </SpaceBetweenContainer>
    </header>
    {children}
  </aside>
);
