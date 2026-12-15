import { Home } from '../components/Home/index.tsx';
import './page.css';

const HomePage = () => (
  <main className="home">
    <div className="home__content">
      <h1 className="home__title">wanderlist.</h1>
      <Home />
    </div>
  </main>
);

export default HomePage;
