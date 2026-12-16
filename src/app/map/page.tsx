import { Map } from '../../components/Map/index.tsx';
import { TripDrawer } from '../../components/TripDrawer/index.tsx';
import {
  Body,
  Link,
  SpaceBetweenContainer,
} from '../../components/ui/index.ts';
import './page.css';

interface MapPageProps {
  searchParams: Promise<{ trip?: string | string[] }>;
}

const MapPage = async ({ searchParams }: MapPageProps) => {
  const { trip } = await searchParams;
  const tripId = typeof trip === 'string' ? trip : undefined;

  return (
    <div className="dashboard">
      <aside className="dashboard__panel">
        <SpaceBetweenContainer>
          <h1 className="dashboard__title">wanderlist.</h1>
          <Link text="Back to trips" href="/" />
        </SpaceBetweenContainer>
        {tripId ? (
          <TripDrawer key={tripId} tripId={tripId} />
        ) : (
          <Body text="No trip selected." />
        )}
      </aside>
      <main className="dashboard__map">
        <Map />
      </main>
    </div>
  );
};

export default MapPage;
