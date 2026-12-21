import { AuthLink } from '../components/AuthLink/index.tsx';
import { Home } from '../components/Home/index.tsx';
import { PageWrapper, SpaceBetweenContainer } from '../components/ui/index.ts';
import './page.css';

const HomePage = () => (
  <PageWrapper>
    <SpaceBetweenContainer>
      <h1 className="home__title">wanderlist.</h1>
      <AuthLink />
    </SpaceBetweenContainer>
    <Home />
  </PageWrapper>
);

export default HomePage;
