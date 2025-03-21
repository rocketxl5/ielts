import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ScrollToTop } from '../features/ScrollToTop';

export const RootLayout = () => {
  const pathname = useLocation();

  useEffect(() => {
    <ScrollToTop />;
  }, [pathname]);

  return (
    <div className="min-h-screen w-full">
      <Outlet />
    </div>
  );
};
