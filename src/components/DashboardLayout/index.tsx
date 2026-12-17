import type { ReactNode } from 'react';
import { Link, SpaceBetweenContainer } from '../ui/index.ts';
import './DashboardLayout.css';

interface DashboardLayoutProps {
  drawer: ReactNode;
  map: ReactNode;
}

export const DashboardLayout = ({ drawer, map }: DashboardLayoutProps) => (
  <div className="dashboard">
    <aside className="dashboard__panel">
      <SpaceBetweenContainer>
        <h1 className="dashboard__title">wanderlist.</h1>
        <Link text="Back to trips" href="/" />
      </SpaceBetweenContainer>
      {drawer}
    </aside>
    <main className="dashboard__map">{map}</main>
  </div>
);
