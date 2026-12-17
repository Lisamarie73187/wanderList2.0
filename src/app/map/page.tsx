import { DashboardLayout } from '../../components/DashboardLayout/index.tsx';
import { Map } from '../../components/Map/index.tsx';
import { TripDrawer } from '../../components/TripDrawer/index.tsx';
import { TripMap } from '../../components/TripMap/index.tsx';
import { TripPlacesProvider } from '../../components/TripPlaces/index.tsx';
import { Body } from '../../components/ui/index.ts';

interface MapPageProps {
  searchParams: Promise<{ trip?: string | string[] }>;
}

const MapPage = async ({ searchParams }: MapPageProps) => {
  const { trip } = await searchParams;
  const tripId = typeof trip === 'string' ? trip : undefined;

  if (!tripId) {
    return (
      <DashboardLayout
        drawer={<Body text="No trip selected." />}
        map={<Map />}
      />
    );
  }

  return (
    <TripPlacesProvider key={tripId} tripId={tripId}>
      <DashboardLayout
        drawer={<TripDrawer key={tripId} tripId={tripId} />}
        map={<TripMap />}
      />
    </TripPlacesProvider>
  );
};

export default MapPage;
