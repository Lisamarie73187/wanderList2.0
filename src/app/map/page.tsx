import { EmptyDashboard } from '../../components/EmptyDashboard/index.tsx';
import { TripDashboard } from '../../components/TripDashboard/index.tsx';
import './page.css';

interface MapPageProps {
  searchParams: Promise<{ trip?: string | string[] }>;
}

const MapPage = async ({ searchParams }: MapPageProps) => {
  const { trip } = await searchParams;
  const tripId = typeof trip === 'string' ? trip : undefined;

  if (!tripId) {
    return <EmptyDashboard />;
  }

  return <TripDashboard tripId={tripId} />;
};

export default MapPage;
