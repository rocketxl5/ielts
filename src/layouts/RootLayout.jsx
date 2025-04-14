import { Outlet } from 'react-router-dom';
import { HideMenu } from '../utils/HideMenu';
import { Overlay } from '../utils/Overlay';
import { ScrollToTop } from '../utils/ScrollToTop';
import { useViewportContext } from '../contexts/viewport/useViewportContext';

export const RootLayout = () => {
  const { isMobile } = useViewportContext();

  return (
    <div className="min-h-screen w-full">
      {isMobile && (
        <>
          <HideMenu />
          <Overlay variant="menu" />
        </>
      )}
      <ScrollToTop />
      <Outlet />
    </div>
  );
};
