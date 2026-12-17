import { DashboardPanel } from '../DashboardPanel/index.tsx';
import { Map } from '../Map/index.tsx';
import { Body } from '../ui/index.ts';

export const EmptyDashboard = () => (
  <div className="dashboard">
    <DashboardPanel>
      <Body text="No trip selected." />
    </DashboardPanel>
    <main>
      <Map />
    </main>
  </div>
);
