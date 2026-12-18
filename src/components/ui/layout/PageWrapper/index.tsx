import type { ReactNode } from 'react';
import './PageWrapper.css';

type PageWrapperBackground = 'surface' | 'background';

export interface PageWrapperProps {
  children: ReactNode;
  background?: PageWrapperBackground;
}

export const PageWrapper = ({
  children,
  background = 'surface',
}: PageWrapperProps) => (
  <main className="page-wrapper" data-background={background}>
    {children}
  </main>
);
