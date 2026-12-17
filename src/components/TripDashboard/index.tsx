import { DashboardPanel } from '../DashboardPanel/index.tsx';
import { TripDrawer } from '../TripDrawer/index.tsx';
import { TripMap } from '../TripMap/index.tsx';
import { TripPlacesProvider } from '../TripPlaces/index.tsx';

interface TripDashboardProps {
  tripId: string;
}

export const TripDashboard = ({ tripId }: TripDashboardProps) => (
  <TripPlacesProvider key={tripId} tripId={tripId}>
    <div className="dashboard">
      <DashboardPanel>
        <TripDrawer key={tripId} tripId={tripId} />
      </DashboardPanel>
      <main>
        <TripMap />
      </main>
    </div>
  </TripPlacesProvider>
);
