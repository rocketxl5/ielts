import { Outlet } from 'react-router-dom';
import { HideMenu } from '../utils/HideMenu';
import { Overlay } from '../utils/Overlay';
import { ScrollToTop } from '../utils/ScrollToTop';

export const RootLayout = () => {
  return (
    <div className="min-h-screen w-full">
      <HideMenu />
      <Overlay />
      <ScrollToTop />
      <Outlet />
    </div>
  );
};
