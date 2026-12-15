import { Map } from '../../components/Map/index.tsx';
import './page.css';

const MapPage = () => (
  <div className="dashboard">
    <aside className="dashboard__panel">
      <h1 className="dashboard__title">wanderlist.</h1>
    </aside>
    <main className="dashboard__map">
      <Map />
    </main>
  </div>
);

export default MapPage;
