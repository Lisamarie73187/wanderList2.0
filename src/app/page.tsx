import { Home } from '../components/Home/index.tsx';
import { PageWrapper } from '../components/ui/index.ts';
import './page.css';

const HomePage = () => (
  <PageWrapper>
    <h1 className="home__title">wanderlist.</h1>
    <Home />
  </PageWrapper>
);

export default HomePage;
