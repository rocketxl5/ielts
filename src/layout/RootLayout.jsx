import { Outlet } from 'react-router-dom';
import { HideMenu } from '../utils/HideMenu';
import { ScrollToTop } from '../utils/ScrollToTop';

export const RootLayout = () => {
  return (
    <div className="min-h-screen w-full">
      <HideMenu />
      <ScrollToTop />
      <Outlet />
    </div>
  );
};
