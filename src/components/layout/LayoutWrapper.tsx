'use client';

import { usePathname } from 'next/navigation';
import { ReactNode, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import ZigzagSidebar from './ZigzagSidebar';
import WelcomeScreen from '@/components/WelcomeScreen';
import Popup from '@/components/Popup';
import GlobalLoader from '@/components/loading/GlobalLoader';
import ScrollToTop from './ScrollToTop';
import { SidebarProvider } from '@/contexts/SidebarContext';

interface LayoutWrapperProps {
  children: ReactNode;
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');

  // On admin routes, only render children
  if (isAdminRoute) {
    return <>{children}</>;
  }

  // On public routes, render full layout
  return (
    <SidebarProvider>
      <GlobalLoader />
      <WelcomeScreen />
      <Popup />
      <Header />
      <ZigzagSidebar />
      <main className="min-h-screen">
        {children}
      </main>
      <Footer />
      <ScrollToTop />
    </SidebarProvider>
  );
}
