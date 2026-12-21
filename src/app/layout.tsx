import type { Metadata } from 'next';
import { DM_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { AuthProvider } from '../components/AuthProvider/index.tsx';
import { QueryProvider } from '../components/QueryProvider/index.tsx';
import '../styles/tokens.css';
import '../styles/reset.css';

interface RootLayoutProps {
  children: ReactNode;
}

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' });

export const metadata: Metadata = {
  title: 'WanderList',
};

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang="en" className={dmSans.variable}>
    <body>
      <QueryProvider>
        <AuthProvider>{children}</AuthProvider>
      </QueryProvider>
    </body>
  </html>
);

export default RootLayout;
