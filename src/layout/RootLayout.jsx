import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { HideMobileMenu } from '../utils/HideMobileMenu';
import { ScrollToTop } from '../utils/ScrollToTop';
export const RootLayout = () => {
  const pathname = useLocation();

  useEffect(() => {}, [pathname]);

  return (
    <div className="min-h-screen w-full">
      <HideMobileMenu />
      <ScrollToTop />
      <Outlet />
    </div>
  );
};
